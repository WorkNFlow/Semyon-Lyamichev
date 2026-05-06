import { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(req: VercelRequest, res: VercelResponse) {
    // Robokassa sends parameters via GET for FailURL
    const query = req.query;
    
    console.log('[Robokassa Fail Router] User reached fail page:', query);

    // Normalize parameters
    const shp_source = (query.shp_source || query.Shp_source || '').toString().toLowerCase();

    // Determine target URL
    let targetUrl = '/';

    if (shp_source === 'site') {
        // User failed to buy the course
        targetUrl = '/course'; // Redirect back to course page (maybe with error param)
    } else if (shp_source === 'bot' || query.shp_telegram_user_id || query.Shp_telegram_user_id) {
        // User failed to buy a file via Telegram bot
        targetUrl = '/telegram/fail';
    } else {
        // Default fallback
        targetUrl = '/course';
    }

    console.log(`[Robokassa Fail Router] Redirecting ${shp_source} user to: ${targetUrl}`);
    
    return res.redirect(302, targetUrl);
}
