import { VercelRequest, VercelResponse } from '@vercel/node';
import crypto from 'crypto';

export default async function handler(req: VercelRequest, res: VercelResponse) {
    // Robokassa can send ResultURL as POST (default) or GET depending on settings
    const body = req.method === 'POST' ? req.body : req.query;
    
    console.log('[Robokassa Router] Received webhook:', {
        method: req.method,
        invId: body.InvId,
        shp_source: body.shp_source
    });

    try {
        // Detect if this is a bot payment
        const isBotPayment = body.shp_source === 'bot' || body.shp_telegram_user_id || body.Shp_telegram_user_id;

        if (isBotPayment) {
            console.log('[Router] Routing to bot...');
            const botWebhookUrl = process.env.BOT_WEBHOOK_URL;
            if (!botWebhookUrl) {
                console.error('[Router] BOT_WEBHOOK_URL is not set');
                return res.status(500).send('Bot routing error');
            }

            // Forward the request to the bot's own Vercel deployment
            const botResponse = await fetch(botWebhookUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body),
            });
            
            const botResult = await botResponse.text();
            console.log('[Router] Bot response:', botResult);

            // Propagate the bot's response (usually OK...) back to Robokassa
            if (botResponse.ok && botResult.includes('OK')) {
                return res.status(200).send(botResult);
            } else {
                return res.status(500).send(`Bot error: ${botResult}`);
            }
            
        } else {
            // Handle site payment (Whop integration)
            await handleSitePayment(body, res);
            return;
        }
        
    } catch (error) {
        console.error('[Router] Critical Error:', error);
        return res.status(500).send('Internal Server Error');
    }
}

async function handleSitePayment(body: Record<string, unknown>, res: VercelResponse) {
    const {
        OutSum,
        InvId,
        SignatureValue,
        shp_source,
        shp_whop_user_id,
        shp_email
    } = body;

    const isTestMode = process.env.ROBOKASSA_TEST_MODE === 'true';
    const pass2 = isTestMode ? process.env.ROBOKASSA_PASS2_TEST : process.env.ROBOKASSA_PASS2;

    console.log('[Robokassa Webhook] Processing site payment:', {
        OutSum,
        InvId,
        shp_whop_user_id,
        shp_email,
        isTestMode
    });

    if (!OutSum || !InvId || !SignatureValue || !shp_whop_user_id || !shp_email || !pass2) {
        console.error('[Robokassa Webhook] Missing required parameters');
        return res.status(400).send('Bad Request');
    }

    // Calculate signature
    const signatureString = `${OutSum}:${InvId}:${pass2}:shp_email=${shp_email}:shp_source=${shp_source}:shp_whop_user_id=${shp_whop_user_id}`;
    const expectedSignature = crypto.createHash('md5').update(signatureString).digest('hex');

    if (expectedSignature.toUpperCase() !== SignatureValue.toUpperCase()) {
        console.error('[Robokassa Webhook] Invalid Signature');
        return res.status(400).send('Invalid Signature');
    }

    try {
        // Step 1: Generate a unique promo code on Whop
        console.log(`[Whop] Generating promo code for ${shp_email}...`);
        const promoCode = await generateWhopPromoCode(InvId);
        console.log(`[Whop] Generated code: ${promoCode}`);

        // Step 2: Send the promo code via Brevo
        console.log(`[Brevo] Sending email to ${shp_email}...`);
        await sendPromoEmail(shp_email, promoCode);
        console.log(`[Brevo] Email sent successfully.`);

    } catch (error) {
        console.error('[Workflow Error] Failed to complete post-payment logic:', error);
        // We still return OK to Robokassa so it doesn't retry infinitely, 
        // but we should log this heavily.
    }

    return res.status(200).send(`OK${InvId}`);
}

async function generateWhopPromoCode(invId: string): Promise<string> {
    const whopApiKey = process.env.WHOP_API_KEY;
    const companyId = process.env.WHOP_COMPANY_ID;
    const planId = process.env.WHOP_PLAN_ID;

    if (!whopApiKey || !companyId || !planId) {
        throw new Error('Missing Whop configuration (API_KEY, COMPANY_ID, or PLAN_ID)');
    }

    // Generate a unique code string
    const uniqueSuffix = crypto.randomBytes(3).toString('hex').toUpperCase();
    const code = `AI-COURSE-${invId}-${uniqueSuffix}`;

    // Note: Switching to v2 API which is more modern and well-documented for promo codes
    const appId = process.env.NEXT_PUBLIC_WHOP_APP_ID;

    const response = await fetch(`https://api.whop.com/api/v2/promo_codes`, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${whopApiKey}`,
            'Content-Type': 'application/json',
            // Adding these headers can help when using App Tokens or specifically scoped keys
            ...(appId ? { 'X-App-Id': appId } : {}),
            'X-Company-Id': companyId
        },
        body: JSON.stringify({
            company_id: companyId,
            code: code,
            promo_type: 'percentage',
            amount_off: 100, // 100% discount
            base_currency: 'usd', 
            duration: 'once',
            plan_ids: [planId], 
            stock: 1,
            unlimited_stock: false,
            one_per_customer: true,
            new_users_only: false 
        })
    });

    if (!response.ok) {
        const error = await response.json();
        console.error('[Whop API Error Payload]', {
            status: response.status,
            statusText: response.statusText,
            data: error
        });
        throw new Error(`Whop Promo Code Error (${response.status}): ${JSON.stringify(error)}`);
    }

    return code;
}

async function sendPromoEmail(toEmail: string, promoCode: string) {
    const brevoKey = process.env.BREVO_API_KEY;
    const senderEmail = process.env.SUPPORT_EMAIL || 'semyonlyam.business@gmail.com';
    const senderName = process.env.SENDER_NAME || 'Семён Лямичев';

    if (!brevoKey) {
        throw new Error('Missing BREVO_API_KEY');
    }

    const response = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: {
            'api-key': brevoKey,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            sender: {
                email: senderEmail,
                name: senderName,
            },
            to: [{ email: toEmail }],
            subject: 'Твой доступ к курсу Web AI',
            htmlContent: `
                <!DOCTYPE html>
                <html>
                <head>
                    <style>
                        body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; line-height: 1.6; color: #1a1a1a; margin: 0; padding: 0; }
                        .container { max-width: 600px; margin: 0 auto; padding: 40px 20px; }
                        .card { background: #ffffff; border: 1px solid #e5e7eb; border-radius: 24px; padding: 40px; text-align: center; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); }
                        .logo { color: #009090; font-size: 24px; font-weight: bold; margin-bottom: 30px; }
                        h1 { font-size: 24px; font-weight: 800; margin-bottom: 16px; color: #1a1a1a; }
                        p { font-size: 16px; color: #4b5563; margin-bottom: 32px; }
                        .promo-box { background: #f0fdfa; border: 2px dashed #009090; border-radius: 16px; padding: 24px; margin-bottom: 32px; }
                        .promo-code { font-family: "Courier New", Courier, monospace; font-size: 32px; font-weight: bold; color: #009090; letter-spacing: 4px; margin: 0; }
                        .btn { display: inline-block; background: #009090; color: #ffffff !important; text-decoration: none; padding: 16px 32px; border-radius: 12px; font-weight: 600; font-size: 16px; transition: opacity 0.2s; }
                        .footer { margin-top: 32px; font-size: 14px; color: #9ca3af; }
                    </style>
                </head>
                <body>
                    <div class="container">
                        <div class="card">
                            <div class="logo">SL</div>
                            <h1>Оплата прошла успешно!</h1>
                            <p>Поздравляем! Ты получил доступ к курсу <b>Web AI</b>. Используй этот промокод при оформлении доступа на Whop, чтобы получить 100% скидку.</p>
                            
                            <div class="promo-box">
                                <div class="promo-code">${promoCode}</div>
                            </div>
                            
                            <a href="https://whop.com/web-ai-673e/web-ai-course/" class="btn">Активировать курс →</a>
                            
                            <div class="footer">
                                Промокод одноразовый и привязан к твоему аккаунту.<br>
                                Если возникли вопросы, просто ответь на это письмо.
                            </div>
                        </div>
                    </div>
                </body>
                </html>
            `,
        }),
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(`Brevo error: ${JSON.stringify(error)}`);
    }

    return response.json();
}


