# Smart Shop — www.cargolf.net

متجر إلكتروني احترافي بثلاث لغات (العربية / الإنجليزية / الإسبانية) على النطاق **https://www.cargolf.net**

## المميزات

- اللغات: العربية (RTL)، الإنجليزية (كينيا، أوغندا، تنزانيا، زامبيا، والكاميرون)، والإسبانية
- عملات محلية للأسواق الأفريقية الجديدة: KES, UGX, TZS, ZMW, XAF
- الدفع عند الاستلام · توصيل مجاني · استرداد 30 يومًا
- صفحة منتج + هبوط + لوحة تحكم

## التشغيل المحلي

```bash
npm install
npm run dev
```

افتح http://localhost:3000

## ربط النطاق www.cargolf.net (Vercel)

1. ارفع المشروع إلى GitHub أو انشر مباشرة:
   ```bash
   npx vercel
   ```
2. من لوحة Vercel → Project → Settings → Domains أضف:
   - `www.cargolf.net`
   - `cargolf.net` (اختياري مع إعادة توجيه إلى www)
3. في لوحة DNS عند مزوّد النطاق (Namecheap أو غيره) ضع:
   - **www** → CNAME إلى `cname.vercel-dns.com`
   - أو سجّل **A** حسب تعليمات Vercel
4. انتظر انتشار DNS (دقائق إلى ساعات)

متغير البيئة المطلوب:

```
NEXT_PUBLIC_SITE_URL=https://www.cargolf.net
```

لوحة التحكم بعد النشر: https://www.cargolf.net/admin

## Meta Pixel

The English-market pixel is enabled for Kenya, Uganda, Tanzania, Zambia, and Cameroon
alongside pixel `2098415630739868`. Pixel `964436486676478` is excluded from those five
markets and remains active elsewhere. To send server-side Conversions API events to the English pixel,
configure `FB_CAPI_TOKEN_ENGLISH` in Vercel with the pixel's access token. Without
that token, browser pixel events still work, but server events for that pixel are skipped.
Successfully saved COD orders send both `Lead` and `Purchase` events through the browser pixel and,
where a pixel's CAPI token is configured, the Conversions API, using matching event IDs for deduplication.
