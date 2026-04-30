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

async function handleSitePayment(body: any, res: VercelResponse) {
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
        console.error('[Robokassa Webhook] Missing required parameters', { 
            hasOutSum: !!OutSum, 
            hasInvId: !!InvId, 
            hasSig: !!SignatureValue, 
            hasUserId: !!shp_whop_user_id,
            hasEmail: !!shp_email,
            hasPass2: !!pass2
        });
        return res.status(400).send('Bad Request');
    }

    // Calculate signature: OutSum:InvId:Pass2:shp_email=...:shp_source=site:shp_whop_user_id=...
    const signatureString = `${OutSum}:${InvId}:${pass2}:shp_email=${shp_email}:shp_source=${shp_source}:shp_whop_user_id=${shp_whop_user_id}`;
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
    const whopPlanId = process.env.WHOP_PLAN_ID; // We use Plan ID for Waitlist API

    if (!whopApiKey || !whopPlanId) {
        console.error('[Robokassa Webhook] Missing WHOP_API_KEY or WHOP_PLAN_ID');
        return res.status(200).send(`OK${InvId}`);
    }

    try {
        // Step 1: Add user to waitlist
        console.log(`[Whop API] Adding user ${shp_email} to waitlist for plan ${whopPlanId}...`);
        const waitlistResponse = await fetch(`https://api.whop.com/api/v1/plans/${whopPlanId}/waitlist`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${whopApiKey}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email: shp_email })
        });

        const waitlistStatus = waitlistResponse.status;
        const waitlistData = await waitlistResponse.json();

        console.log(`[Whop API] Waitlist response (${waitlistStatus}):`, JSON.stringify(waitlistData));

        let entryId = waitlistData.id;

        if (!waitlistResponse.ok) {
            // If user is already on waitlist, Whop might return an error but we still want to approve them
            // Check if error suggests user already exists or if we can find them
            console.log(`[Whop API] Waitlist addition failed, checking if user already has an entry...`);
            
            // Try to fetch entries for this plan to find the user
            const entriesResponse = await fetch(`https://api.whop.com/api/v1/entries?plan_ids[]=${whopPlanId}`, {
                headers: { 'Authorization': `Bearer ${whopApiKey}` }
            });
            const entriesData = await entriesResponse.json();
            
            if (entriesResponse.ok && entriesData.data) {
                const existingEntry = entriesData.data.find((e: any) => e.user && e.user.email?.toLowerCase() === shp_email.toLowerCase());
                if (existingEntry) {
                    console.log(`[Whop API] Found existing entry: ${existingEntry.id} with status ${existingEntry.status}`);
                    
                    if (existingEntry.status === 'approved') {
                        console.log(`[Whop API] Entry is already approved. Skipping approval step.`);
                        return res.status(200).send(`OK${InvId}`);
                    }
                    
                    entryId = existingEntry.id;
                }
            }
        }

        if (!entryId) {
            console.error('[Whop API] Could not obtain entry ID for approval');
            return res.status(200).send(`OK${InvId}`);
        }

        // Step 2: Approve the entry
        console.log(`[Whop API] Approving waitlist entry ${entryId}...`);
        const approveResponse = await fetch(`https://api.whop.com/api/v1/entries/${entryId}/approve`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${whopApiKey}`,
                'Content-Type': 'application/json'
            }
        });

        const approveStatus = approveResponse.status;
        const approveData = await approveResponse.json();

        console.log(`[Whop API] Approve response (${approveStatus}):`, JSON.stringify(approveData));

        if (!approveResponse.ok) {
            console.error('[Whop API] Approval Failed:', approveData);
        } else {
            console.log(`[Whop API] Success! User ${shp_email} approval job initiated: ${approveData.job_id}`);
        }
    } catch (error) {
        console.error('[Whop API] Connection Error:', error);
    }

    return res.status(200).send(`OK${InvId}`);
}

