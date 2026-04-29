import { VercelRequest, VercelResponse } from '@vercel/node';
import crypto from 'crypto';

export default async function handler(req: VercelRequest, res: VercelResponse) {
    // 1. Get the authorization code from the query parameters
    const code = req.query.code as string;

    if (!code) {
        return res.status(400).json({ error: 'Missing code parameter' });
    }

    const clientId = process.env.VITE_WHOP_CLIENT_ID || process.env.WHOP_CLIENT_ID;
    const clientSecret = process.env.WHOP_CLIENT_SECRET;
    const appUrl = process.env.VITE_APP_URL || `https://${req.headers.host}`;
    const redirectUri = `${appUrl}/api/auth/whop-callback`;

    // Retrieve the code_verifier from cookies
    const cookies = req.headers.cookie;
    let codeVerifier = '';
    if (cookies) {
        const match = cookies.match(/whop_code_verifier=([^;]+)/);
        if (match) codeVerifier = match[1];
    }

    if (!codeVerifier) {
        return res.status(400).json({ error: 'Missing PKCE code_verifier cookie' });
    }

    try {
        // 2. Exchange code for access token
        const tokenResponse = await fetch('https://api.whop.com/oauth/token', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                grant_type: 'authorization_code',
                code,
                client_id: clientId,
                client_secret: clientSecret,
                redirect_uri: redirectUri,
                code_verifier: codeVerifier,
            }),
        });

        const tokenData = await tokenResponse.json();

        if (!tokenResponse.ok) {
            console.error('Whop OAuth Token Error:', tokenData);
            return res.status(500).json({ error: 'Failed to exchange token', details: tokenData });
        }

        const accessToken = tokenData.access_token;

        // 3. Fetch user information using the access token
        const userResponse = await fetch('https://api.whop.com/api/v2/me', {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${accessToken}`,
            },
        });

        const userData = await userResponse.json();

        if (!userResponse.ok) {
            console.error('Whop User Info Error:', userData);
            return res.status(500).json({ error: 'Failed to fetch user info', details: userData });
        }

        const whopUserId = userData.id;

        // 4. Generate Robokassa Payment URL
        const isTestMode = process.env.ROBOKASSA_TEST_MODE === 'true';
        const merchant = process.env.ROBOKASSA_MERCHANT;
        const pass1 = isTestMode ? process.env.ROBOKASSA_PASS1_TEST : process.env.ROBOKASSA_PASS1;
        const outSum = '1000.00'; // Ensure decimal format if required or string
        const invId = '0'; // Let Robokassa generate the InvId or provide your own
        const description = 'Курс Web AI';
        
        // We need to pass the whop user id to Robokassa so it returns it in the webhook
        // shp_ parameters must be included in the signature calculation IN ALPHABETICAL ORDER
        const shp_whop_user_id = whopUserId;
        const shp_source = 'site';

        // Signature format: MerchantLogin:OutSum:InvId:Pass1:shp_param1=value1:shp_param2=value2
        // Alphabetical: shp_source comes before shp_whop_user_id
        const signatureString = `${merchant}:${outSum}:${invId}:${pass1}:shp_source=${shp_source}:shp_whop_user_id=${shp_whop_user_id}`;
        const signature = crypto.createHash('md5').update(signatureString).digest('hex');

        const urlParams: Record<string, string> = {
            MerchantLogin: merchant || '',
            OutSum: outSum,
            InvId: invId,
            Description: description,
            SignatureValue: signature,
            shp_source: shp_source,
            shp_whop_user_id: shp_whop_user_id,
        };

        if (isTestMode) {
            urlParams.IsTest = '1';
        }

        const params = new URLSearchParams(urlParams);

        const robokassaUrl = `https://auth.robokassa.ru/Merchant/Index.aspx?${params.toString()}`;

        // 5. Redirect user to Robokassa
        res.redirect(302, robokassaUrl);

    } catch (error) {
        console.error('Auth Callback Error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}
