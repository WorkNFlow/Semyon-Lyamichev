import { VercelRequest, VercelResponse } from '@vercel/node';
import crypto from 'crypto';

export default async function handler(req: VercelRequest, res: VercelResponse) {
    // Robokassa can send ResultURL as POST (default) or GET depending on settings
    const body = req.method === 'POST' ? req.body : req.query;
    
    console.log('[Robokassa Webhook] Received webhook:', {
        method: req.method,
        url: req.url,
        body: body
    });

    try {
        const { shp_source } = body;

        if (shp_source === 'bot') {
            console.log('[Robokassa Webhook] Routing to bot...');
            const botWebhookUrl = process.env.BOT_WEBHOOK_URL;
            if (!botWebhookUrl) {
                console.error('BOT_WEBHOOK_URL is not set');
                return res.status(500).send('Bot routing error');
            }

            await fetch(botWebhookUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body),
            });
            
            return res.status(200).send(`OK${body.InvId}`);
            
        } else {
            // Handle site payment
            await handleSitePayment(body, res);
            return;
        }
        
    } catch (error) {
        console.error('[Robokassa Webhook] Critical Error:', error);
        return res.status(500).send('Internal Server Error');
    }
}

async function handleSitePayment(body: any, res: VercelResponse) {
    const {
        OutSum,
        InvId,
        SignatureValue,
        shp_source,
        shp_whop_user_id
    } = body;

    const isTestMode = process.env.ROBOKASSA_TEST_MODE === 'true';
    const pass2 = isTestMode ? process.env.ROBOKASSA_PASS2_TEST : process.env.ROBOKASSA_PASS2;

    console.log('[Robokassa Webhook] Processing site payment:', {
        OutSum,
        InvId,
        shp_whop_user_id,
        isTestMode
    });

    if (!OutSum || !InvId || !SignatureValue || !shp_whop_user_id || !pass2) {
        console.error('[Robokassa Webhook] Missing required parameters', { 
            hasOutSum: !!OutSum, 
            hasInvId: !!InvId, 
            hasSig: !!SignatureValue, 
            hasUserId: !!shp_whop_user_id,
            hasPass2: !!pass2
        });
        return res.status(400).send('Bad Request');
    }

    // Calculate signature: OutSum:InvId:Pass2:shp_source=site:shp_whop_user_id=... (Alphabetical order of shp_*)
    const signatureString = `${OutSum}:${InvId}:${pass2}:shp_source=${shp_source}:shp_whop_user_id=${shp_whop_user_id}`;
    const expectedSignature = crypto.createHash('md5').update(signatureString).digest('hex');

    if (expectedSignature.toUpperCase() !== SignatureValue.toUpperCase()) {
        console.error('[Robokassa Webhook] Invalid Signature', { 
            received: SignatureValue, 
            expected: expectedSignature,
            signatureString: signatureString.replace(pass2, '***') // Log string without password
        });
        return res.status(400).send('Invalid Signature');
    }

    console.log('[Robokassa Webhook] Signature valid. Calling Whop API...');

    const whopApiKey = process.env.WHOP_API_KEY;
    const whopProductId = process.env.WHOP_PRODUCT_ID;

    if (!whopApiKey || !whopProductId) {
        console.error('[Robokassa Webhook] Missing WHOP_API_KEY or WHOP_PRODUCT_ID');
        return res.status(200).send(`OK${InvId}`);
    }

    try {
        const response = await fetch('https://api.whop.com/api/v2/memberships', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${whopApiKey}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                product_id: whopProductId,
                user_id: shp_whop_user_id,
                send_email: true
            })
        });

        const data = await response.json();

        if (!response.ok) {
            console.error('[Whop API] Membership Creation Failed:', data);
        } else {
            console.log(`[Whop API] Success! Created membership for user: ${shp_whop_user_id}`, data);
        }
    } catch (error) {
        console.error('[Whop API] Connection Error:', error);
    }

    return res.status(200).send(`OK${InvId}`);
}

