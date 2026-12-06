// قالب‌بندی تاریخ و عدد، بر اساس زبان صفحه.
//
// هر دو موقع build اجرا می‌شوند و نتیجه‌شان داخل HTML ثابت می‌نشیند، پس
// بازدیدکننده هیچ محاسبه‌ای نمی‌بیند و با جاوااسکریپت خاموش هم درست است.
//
// در صفحهٔ فارسی، fa-IR هم تاریخ را شمسی می‌کند و هم ارقام را فارسی — همان
// قاعده‌ای که در بقیهٔ سایت هست: ارقام هر صفحه به زبان همان صفحه.

/** «۳۱ شهریور ۱۴۰۵» در فارسی، «21 September 2026» در انگلیسی.
 *  short: فقط ماه و سال — «شهریور ۱۴۰۵»، «Sept 2026» — برای ستون تاریخ فهرست‌ها. */
export function formatDate(iso: string, locale: string, length: "long" | "short" = "long"): string {
  return new Intl.DateTimeFormat(
    locale,
    length === "long" ? { year: "numeric", month: "long", day: "numeric" } : { year: "numeric", month: "short" },
  ).format(new Date(`${iso}T12:00:00Z`));
}

/** digits: کمترین تعداد رقم — ۲ یعنی «۰۱»، «01». */
export function formatNumber(n: number, locale: string, digits = 1): string {
  return new Intl.NumberFormat(locale, { minimumIntegerDigits: digits }).format(n);
}
