// لإضافة فيديو جديد: ارفع الملف في videos/ وضيف سطر هنا بنفس الشكل.
// p:1 بيخلي الفيديو يظهر في الأول (اختياري).
var LAST_UPDATE = "14 ديسمبر 2026";
var SECTIONS = [
  {id:"new", name:"أشكال جديدة", note:"أشكال جديدة للقرآن"},
  {id:"aya", name:"آية وذكر", note:"ريلز القرآن على تيك توك"},
  {id:"ma3loma", name:"معلومة في ٢٠ ثانية", note:""},
  {id:"oudisia", name:"أوديسيا", note:""},
  {id:"english", name:"إنجليزي من الألف للياء", note:""}
];
var VIDEOS = [
{s:"new", p:1, t:"سورة الرعد – الآية ٢٨ (خلفية سما)", f:"videos/raad28-single-sky.mp4", d:20, date:"2026-12-14"},
{s:"new", p:1, t:"سورة الطلاق – الآية ٣ (كلمة كبيرة)", f:"videos/talaq3-bigword.mp4", d:20, date:"2026-12-14"},
{s:"new", p:1, t:"سورة العنكبوت – الآية ٦٩ (مع الترجمة)", f:"videos/ankabut69-bilingual.mp4", d:18, date:"2026-12-14"},
{s:"new", p:1, t:"سورة الضحى (شكل المصحف)", f:"videos/duha-mushaf.mp4", d:20, date:"2026-12-14"},
{s:"new", p:1, t:"آل عمران – الآية ١٣٩ (كلمة بكلمة)", f:"videos/alimran139-wordbyword.mp4", d:15, date:"2026-12-14"},
{s:"aya", t:"سورة الأحزاب – الآيات ٤١–٤٢", f:"videos/ahzab-33-41-42.mp4", d:18, date:"2026-12-13"},
{s:"aya", t:"سورة الأنفال – الآية ٤٦", f:"videos/anfal-8-46.mp4", d:20, date:"2026-12-13"},
{s:"aya", t:"سورة البقرة – الآية ١٥٢", f:"videos/baqara-2-152.mp4", d:16, date:"2026-12-13"},
{s:"aya", t:"حديث البخاري ٦٠١٨", f:"videos/bukhari-6018.mp4", d:12, date:"2026-12-13"},
{s:"aya", t:"حديث البخاري ٦٣٠٦", f:"videos/bukhari-6306.mp4", d:31, date:"2026-12-13"},
{s:"aya", t:"حديث البخاري ٦٣٠٧", f:"videos/bukhari-6307.mp4", d:20, date:"2026-12-13"},
{s:"aya", t:"حديث البخاري ٦٤٠٣", f:"videos/bukhari-6403.mp4", d:17, date:"2026-12-13"},
{s:"aya", t:"حديث البخاري ٦٤٠٥", f:"videos/bukhari-6405.mp4", d:16, date:"2026-12-13"},
{s:"aya", t:"سورة الذاريات – الآية ٥٦", f:"videos/dhariyat-51-56.mp4", d:12, date:"2026-12-13"},
{s:"aya", t:"سورة الفجر – الآيات ٢٧–٢٨", f:"videos/fajr-89-27-28.mp4", d:19, date:"2026-12-13"},
{s:"aya", t:"سورة الليل – الآيات ٥–٧", f:"videos/layl-92-5-7.mp4", d:14, date:"2026-12-13"},
{s:"aya", t:"حديث مسلم ٩١", f:"videos/muslim-91.mp4", d:21, date:"2026-12-13"},
{s:"aya", t:"حديث مسلم ٤٠٨", f:"videos/muslim-408.mp4", d:20, date:"2026-12-13"},
{s:"aya", t:"حديث مسلم ١٨٩٣", f:"videos/muslim-1893.mp4", d:16, date:"2026-12-13"},
{s:"aya", t:"حديث مسلم ٢٦٩٦", f:"videos/muslim-2696.mp4", d:22, date:"2026-12-13"},
{s:"aya", t:"حديث مسلم ٢٧٠٨", f:"videos/muslim-2708.mp4", d:19, date:"2026-12-13"},
{s:"aya", t:"حديث مسلم ٢٧١٤", f:"videos/muslim-2714.mp4", d:22, date:"2026-12-13"},
{s:"aya", t:"سورة المزمل – الآية ٨", f:"videos/muzammil-73-8.mp4", d:13, date:"2026-12-13"},
{s:"aya", t:"سورة التين – الآية ٨", f:"videos/tain-95-8.mp4", d:16, date:"2026-12-13"},
{s:"aya", t:"سورة التوبة – الآية ٥١", f:"videos/tawbah-9-51.mp4", d:22, date:"2026-12-13"},
{s:"aya", t:"سورة الزلزلة – الآيات ٧–٨", f:"videos/zilzal-99-7-8.mp4", d:21, date:"2026-12-13"}
];
