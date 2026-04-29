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

    // 1. Generate code_verifier
    const codeVerifier = base64URLEncode(crypto.randomBytes(32));

    // 2. Generate code_challenge
    const codeChallenge = base64URLEncode(crypto.createHash('sha256').update(codeVerifier).digest());

    // 3. Set cookie so we can retrieve it in the callback
    const isProduction = process.env.NODE_ENV === 'production';
    res.setHeader('Set-Cookie', `whop_code_verifier=${codeVerifier}; Path=/; HttpOnly; SameSite=Lax; Max-Age=3600${isProduction ? '; Secure' : ''}`);

    // 4. Redirect to Whop with PKCE parameters
    const whopOauthUrl = `https://whop.com/oauth?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&response_type=code&code_challenge=${codeChallenge}&code_challenge_method=S256`;
    
    res.redirect(302, whopOauthUrl);
}
