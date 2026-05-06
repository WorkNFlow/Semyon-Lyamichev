import { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(req: VercelRequest, res: VercelResponse) {
    // Robokassa sends parameters via GET for SuccessURL
    const query = req.query;
    
    console.log('[Robokassa Success Router] User reached success page:', query);

    // Normalize parameters (Robokassa can sometimes change case)
    const shp_source = (query.shp_source || query.Shp_source || '').toString().toLowerCase();

    // Determine target URL
    let targetUrl = '/';

    if (shp_source === 'site') {
        // User bought the course on the website
        targetUrl = '/course/success';
    } else if (shp_source === 'bot' || query.shp_telegram_user_id || query.Shp_telegram_user_id) {
        // User bought a file via Telegram bot
        targetUrl = '/telegram/success';
    } else {
        // Default fallback
        targetUrl = '/course/success';
    }

    // Preserve InvId if needed for the success page to show order details
    if (query.InvId) {
        targetUrl += `?InvId=${query.InvId}`;
    }

    console.log(`[Robokassa Success Router] Redirecting ${shp_source} user to: ${targetUrl}`);
    
    return res.redirect(302, targetUrl);
}
