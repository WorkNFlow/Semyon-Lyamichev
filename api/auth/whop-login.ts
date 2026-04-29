import { VercelRequest, VercelResponse } from '@vercel/node';
import crypto from 'crypto';

function base64URLEncode(buffer: Buffer) {
    return buffer.toString('base64')
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=/g, '');
}

export default function handler(req: VercelRequest, res: VercelResponse) {
    const clientId = process.env.VITE_WHOP_CLIENT_ID || process.env.WHOP_CLIENT_ID;
    const redirectUri = process.env.WHOP_REDIRECT_URI || `https://${req.headers.host}/api/auth/whop-callback`;

    console.log('[Whop Login] Initiating OAuth with redirect_uri:', redirectUri);

    // 1. Generate code_verifier (PKCE)
    const codeVerifier = base64URLEncode(crypto.randomBytes(32));

    // 2. Generate code_challenge (PKCE)
    const codeChallenge = base64URLEncode(crypto.createHash('sha256').update(codeVerifier).digest());

    // 3. Generate state for CSRF protection
    const state = base64URLEncode(crypto.randomBytes(16));
    
    // 4. Generate nonce (Required for openid scope)
    const nonce = base64URLEncode(crypto.randomBytes(16));

    // 5. Set cookies so we can retrieve them in the callback
    const isProduction = process.env.NODE_ENV === 'production';
    const cookieOpts = `Path=/; HttpOnly; SameSite=Lax; Max-Age=3600${isProduction ? '; Secure' : ''}`;
    res.setHeader('Set-Cookie', [
        `whop_code_verifier=${codeVerifier}; ${cookieOpts}`,
        `whop_oauth_state=${state}; ${cookieOpts}`,
        `whop_oauth_nonce=${nonce}; ${cookieOpts}`,
    ]);

    // 6. Redirect to Whop
    const params = new URLSearchParams({
        response_type: 'code',
        client_id: clientId || '',
        redirect_uri: redirectUri,
        scope: 'openid profile email',
        state,
        nonce,
        code_challenge: codeChallenge,
        code_challenge_method: 'S256',
    });

    res.redirect(302, `https://api.whop.com/oauth/authorize?${params}`);
}
