import { VercelRequest, VercelResponse } from '@vercel/node';
import crypto from 'crypto';

export default async function handler(req: VercelRequest, res: VercelResponse) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        const { shp_source } = req.body;

        if (shp_source === 'bot') {
            // Forward to the bot
            const botWebhookUrl = process.env.BOT_WEBHOOK_URL;
            if (!botWebhookUrl) {
                console.error('BOT_WEBHOOK_URL is not set');
                return res.status(500).send('Bot routing error');
            }

            // We forward the exact same body we received
            await fetch(botWebhookUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(req.body),
            });
            
            // Always respond to Robokassa with OK<InvId> to acknowledge
            return res.status(200).send(`OK${req.body.InvId}`);
            
        } else {
            // Handle site payment
            await handleSitePayment(req.body, res);
            return;
        }
        
    } catch (error) {
        console.error('Webhook Error:', error);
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

    if (!OutSum || !InvId || !SignatureValue || !shp_whop_user_id || !pass2) {
        return res.status(400).send('Bad Request');
    }

    // Calculate signature: OutSum:InvId:Pass2:shp_source=site:shp_whop_user_id=... (Alphabetical order of shp_*)
    const signatureString = `${OutSum}:${InvId}:${pass2}:shp_source=${shp_source}:shp_whop_user_id=${shp_whop_user_id}`;
    const expectedSignature = crypto.createHash('md5').update(signatureString).digest('hex');

    // Note: Robokassa SignatureValue might be uppercase, so we compare case-insensitively
    if (expectedSignature.toUpperCase() !== SignatureValue.toUpperCase()) {
        console.error('Robokassa Invalid Signature', { received: SignatureValue, expected: expectedSignature });
        return res.status(400).send('Invalid Signature');
    }

    // --- Signature is valid, Payment is confirmed ---

    const whopApiKey = process.env.WHOP_API_KEY;
    const whopProductId = process.env.WHOP_PRODUCT_ID;

    if (!whopApiKey || !whopProductId) {
        console.error('Missing WHOP_API_KEY or WHOP_PRODUCT_ID environment variables');
        // Still return OK to Robokassa so it doesn't retry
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
            console.error('Whop Membership Creation Error:', data);
        } else {
            console.log(`Site Payment confirmed for InvId: ${InvId}, created Whop membership for user: ${shp_whop_user_id}`, data);
        }
    } catch (error) {
        console.error('Error calling Whop API:', error);
    }

    // Return OK to Robokassa to acknowledge receipt
    return res.status(200).send(`OK${InvId}`);
}
