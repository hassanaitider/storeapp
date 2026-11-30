# CLAUDE.md — Store Cargolf

## Target market
- The target market is **Africa**.
- Prices are shown in the **local currency of each country**.

## Mobile First
- The layout is **Mobile First**: design for the phone screen first, then scale up to tablet and desktop.
- On every product page and landing page, the **image and the title come first**, at the very top of the page.

## Design approval rule
- **No design may be adopted before it is previewed with Playwright MCP.**
- Check every UI change in the browser (mobile viewport first, then desktop) and review the screenshots before treating the work as done.


## قائمة فحص إطلاق صفحة منتج جديد (New Product Launch Checklist)
1. **عزل الملفات:** الصفحة في مجلد مستقل (`src/app/<name>/` و`src/components/<name>/`) دون لمس صفحات المتجر الأخرى.
2. **الباقات:** باقات 1 / 2 / 3 قطع فقط، بدون مقاسات أو ألوان.
3. **النموذج:** إزالة حقلي Email و Note (الاسم والهاتف والمدينة فقط).
4. **DRY_RUN:** اجعل `DRY_RUN = true` قبل أي اختبار، ولا تضعه `false` إلا بعد موافقة صريحة.
5. **فحص 390px:** معاينة الصفحة بـ Playwright على عرض 390px أولاً ثم سطح المكتب (الصورة والعنوان في الأعلى).
6. **الإعلانات:** توليد 3 زوايا إعلانية من كود الصفحة: الألم، الحل والسرعة، العرض والباقات (السعر في الإعلان الثالث فقط).
7. **الأسعار قبل الإطلاق الفعلي:** راجع الأسعار المحلية لكل دولة وثبّت الأسعار الحقيقية (قطعة / قطعتان / ثلاث) في جدول الأسعار `MARKET_DEFS` (مثل `src/components/socket-wrench/market.ts`)، ولا تترك أي دولة بسعر تقديري. لا تحوّل `DRY_RUN` إلى `false` قبل ذلك. والدولة يجب أن تكون معرّفة في المتجر (`CountryCode` و`COUNTRIES`) وإلا يرفض `/api/orders` طلباتها.
