export interface EmotionalConfessionContent {
  eyebrow: string;
  title: string;
  stanzas: string[];
  buttonLabel: string;
}

export interface ApologyLetterContent {
  title: string;
  subtitle: string;
  envelopeLabel: string;
  salutation: string;
  paragraphs: string[];
  signature: string;
}

export interface ApologyInteractionContent {
  question: string;
  buttonLabel: string;
  acknowledgedMessage: string;
}

export interface AnniversaryInviteContent {
  heading: string;
  paragraphs: string[];
  buttonLabel: string;
  subtitle: string;
  targetUrl: string;
}

export const CONFESSION_CONTENT: EmotionalConfessionContent = {
  eyebrow: "From Vandan, Dil Se",
  title: "Hey Muskaan...",
  stanzas: [
    "Hey Muskaan...",
    "Life me mene bahut galtiyan ki hain.",
    "Aur sabse zyada takleef is baat ki hai ki meri kuch galtiyon ki wajah se tujhe hurt hona pada.",
    "Kabhi kabhi insaan apni feelings me itna ulajh jaata hai ki saamne wale ki feelings samajhna hi bhool jaata hai.",
    "Me bhi kai baar aisa hi karta raha.",
    "Mene galat kiya hai.",
    "Me apni galtiyon ko justify nahi karunga.\nNa koi excuse dunga.\nNa ye bolunga ki mera intention galat nahi tha isliye tujhe hurt nahi hona chahiye tha.",
    "Tujhe jo feel hua woh important hai.",
    "Aur aaj me dil se accept karta hu ki meri wajah se tujhe takleef hui.",
    "Mujhe realise hua hai ki sirf kisi se pyaar karna enough nahi hota.",
    "Uska khayal rakhna hota hai.\nUski baat sunni hoti hai.\nUski feelings samajhni hoti hain.\nUski respect karni hoti hai.\nAur sabse important — apne actions se usse safe feel karwana hota hai.",
    "Me perfect nahi hu Muskaan.",
    "Lekin me apni galtiyon ko pehchaan raha hu aur genuinely ek better Vandan banna chahta hu.",
    "Aaj me tujhe kuch dikhana chahta hu.",
    "Kuch videos...\nKuch feelings...\nKuch baatein jo shayad me saamne baithkar kabhi properly nahi keh paaya.",
  ],
  buttonLabel: "EK BAAT AUR DIKHANI HAI...",
};

export const APOLOGY_PAGE_CONTENT: ApologyLetterContent = {
  title: "I'M REALLY SORRY, MUSKAAN.",
  subtitle: "Kuch baatein jo shayad sirf lafzon se nahi, poore dil se kehni thi.",
  envelopeLabel: "Open Vandan's Letter",
  salutation: "Muskaan...",
  paragraphs: [
    "Me nahi jaanta ki ye sab padhkar tu kya feel karegi.",
    "Ho sakta hai tujhe meri baatein achhi lagein.\nHo sakta hai tujhe lage ki me ye sab pehle bhi bol chuka hu.",
    "Aur honestly, agar tujhe aisa lagta hai toh me tujhe blame nahi kar sakta.",
    "Kyunki sirf sorry bolne se sab kuch theek nahi hota.",
    "Mene kai baar galti ki.\nKai baar teri baat ko properly samajhne ke bajaye apni baat samjhaane me laga raha.\nKai baar tujhe woh care aur understanding nahi de paaya jiski tujhe zarurat thi.",
    "Me ye nahi chahta ki tu meri galtiyon ko bhool jaaye.",
    "Me chahta hu ki me unse seekhu.",
    "Me genuinely ek better Vandan banna chahta hu.",
    "Me chahta hu ki tujhe meri taraf se care mile.\nSupport mile.\nRespect mile.\nUnderstanding mile.",
    "Jab tu pareshan ho toh me teri baat sun saku.",
    "Jab tu khush ho toh me teri happiness me genuinely khush ho saku.",
    "Jab tujhe space chahiye ho toh me uski respect kar saku.",
    "Jab tujhe support chahiye ho toh me tere saath khada reh saku.",
    "Me tera caretaker banna chahta hu — iska matlab tujhe control karna nahi, balki tera khayal rakhna, teri independence ki respect karna aur tere liye ek dependable insaan banna hai.",
    "Me chahta hu ki tu apni life me grow kare, apne dreams complete kare aur apne aap par proud feel kare.",
    "Aur me bhi apne actions se better banna chahta hu.",
    "Mujhe pata hai ki trust words se nahi, time aur consistency se wapas banta hai.",
    "Isliye me koi bada claim nahi karunga.",
    "Bas itna kehna chahta hu...",
    "I'm genuinely sorry for the times I hurt you.",
    "I'm sorry for the things I failed to understand.",
    "And I'm sorry for not always being the person you needed me to be.",
    "Thank you for reading this.",
  ],
  signature: "With a lot of realisation and care,\n\nVandan.",
};

export const APOLOGY_INTERACTION_CONTENT: ApologyInteractionContent = {
  question: "Muskaan... kya tu mujhe maaf kar paayegi?",
  buttonLabel: "MAAF KAR DE...",
  acknowledgedMessage:
    "Thank you for reading everything. Me jaanta hu ki sirf ek button se sab theek nahi hota. Me apne actions se better banne ki koshish karunga.",
};

export const ANNIVERSARY_INVITE_CONTENT: AnniversaryInviteContent = {
  heading: "Aur ek chhoti si request...",
  paragraphs: [
    "Jab tera mann ho, please ek baar hamari anniversary wali journey bhi dekh lena.",
    "Kuch memories hain...\nKuch chhoti chhoti baatein hain...\n1001 reasons hain...\nAur ek little universe jo mene tere liye banaya hai.",
  ],
  buttonLabel: "SEE OUR ANNIVERSARY JOURNEY",
  subtitle: "18 December — Two years of memories.",
  targetUrl: "https://18-dec-2year.vercel.app/",
};
