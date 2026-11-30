// ============================================================
// 🎁 GIFT DATA — EDIT HERE to add or change customer content
// ============================================================
// Each key is the URL slug: /gift/aya → id = "aya"
// ============================================================

export interface GiftData {
  name: string;           // Shown in the intro "Make a wish, [name]!"
  senderName?: string;    // Signature at the bottom of the letter (e.g., "Aya ✨")
  envelopeImage: string;  // Path inside /public — the envelope image
  birthdayImage: string;  // Path inside /public — the main birthday card image
  message: string;        // The birthday message (supports \n for line breaks)
  musicUrl?: string;      // Optional: URL to a background music mp3
  accentColor?: string;   // Optional: custom accent color (default: #38bdf8)
}

// ============================================================
// CUSTOMER DATA
// ============================================================
const giftData: Record<string, GiftData> = {

  // ----------------------------------------------------------
  // CUSTOMER: Aya
  // Link: yourdomain.com/gift/aya
  // ----------------------------------------------------------
  aya: {
    name: "Habibty",                                     // اسم مستلم الهدية
    senderName: "your love",                                   // التوقيع في آخر الرسالة (اختياري)
    envelopeImage: "/images/envelope-aya.png",           // صورة الظرف
    birthdayImage: "/images/birthday-aya.png",           // صورة الهدية النهائية
    accentColor: "#38bdf8",                              // اللون الأزرق الفاتح المتوافق مع التصميم الجديد
    musicUrl: "",                                        // رابط الموسيقى هنا
    message: `طبعا ده اول عيد ميلادد نكون مع بعض فيه وعشان مش هعرف اكون معاك للاسف عملتلك حاجه صغيره لحد مشوفك يحبيبي كل سنه وانت طيب يروح قلبي ويارب يجعل ايامك الجايه كلها فرح وسعاده ونجاح واشوفك انجح حد دايما تستاهل كل حاجه حلوه بجد كفايه انك معايا عطول وساندني وفي ضهري عطول في اي حاجه هفضل طول عمري شيفاك احسن حد في الدنيا وجودك بنسبالي هو كل حاجه فعلا ويارب دايما افضل عايشه في حنيتك وطيبتك عليا بحبك اوي يحبيبي ويارب نفضل نكبر مع بعض العمر كلو وكل سنه وانا شيفاك بتنجح وتحقق كل اللي نفسك فيه يعمري. 
birthday my love. I wish you a lifetime of happiness. I love you endlessly, and I'll always be by your side. Forever yours♥️`,
  },

};

export default giftData;