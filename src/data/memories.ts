import {
  DeservedPillar,
  LittleThingItem,
  PromiseItem,
  TimelineMoment,
} from "@/types";

export const TIMELINE_MOMENTS: TimelineMoment[] = [
  {
    id: "beginning",
    phase: "Phase I • Beginning",
    dateLabel: "18 December 2024 • The Start",
    title: "Jab Humari Kahani Shuru Hui",
    description:
      "Tab shayad hum dono ko andaza bhi nahi tha ki ye simple si shuruat do saal ki itni gehri yaadon mein badal jaayegi. Pehli baar jab baat karna ajeeb nahi balki sukoon jaisa lagne laga, wahan se mera sabse khoobsurat safar shuru hua.",
    handwrittenNote: "Ek simple sa hello, aur sab badal gaya.",
    assetId: "rose-proposal",
  },
  {
    id: "first-conversations",
    phase: "Phase II • First Conversations",
    dateLabel: "Late-Night Chats • Endless Topics",
    title: "Bina Topic Ke Ghanto Baatein",
    description:
      "Dheere-dheere din ke har chhote update se lekar raat ki random baaton tak, sab kuch tujhe batane ki aadat lag gayi. Kabhi bina kisi wajah ke hasna, kabhi silly memes bhejna, aur kabhi sirf ek dusre ki awaaz sunke din complete lagna.",
    handwrittenNote: "Editable milestone: Add your favourite first chat memory here",
    assetId: "heart-offering",
    isPlaceholder: true,
  },
  {
    id: "funny-drama",
    phase: "Phase III • Our Madness",
    dateLabel: "Everyday Moments • Cute Chaos",
    title: "Tera Gussa, Meri Overthinking Aur Hasi",
    description:
      "Har din sirf serious ya filmy nahi hota tha, aadhe time toh hum dono ke beech funny drama chalta rehta tha. Tera muh fulana, mera panic mein romantic banne ki koshish mein comedy kar dena, aur phir dono ka has padna.",
    handwrittenNote: "Madam ki court mein Vandan hamesha suspect!",
    assetId: "maff-karde-motti",
  },
  {
    id: "special-moments",
    phase: "Phase IV • Favorite Memories",
    dateLabel: "Shared Smiles • Quiet Comfort",
    title: "Woh Chhoti Chhoti Khas Baatein",
    description:
      "Kisi badi party ya grand gesture se zyada, woh chhote pal yaad rehte hain, jab tu bina soche muskura deti thi, ya jab kisi chhoti si baat par tera chehra khil uthta tha. Mere liye wohi sabse badi yaadein hain.",
    handwrittenNote: "Editable milestone: Add a special date or place we cherish",
    assetId: "sorry-hug-pout",
    isPlaceholder: true,
  },
  {
    id: "learning-growing",
    phase: "Phase V • Realization",
    dateLabel: "Through Storms • Honest Reflection",
    title: "Jab Galtiyon Ne Aaina Dikhaya",
    description:
      "In do saalon mein sirf pyaar hi nahi, galtiyan aur misunderstandings bhi aayin. Aur aaj pehli baar me unhe chhupane ya justify karne ke bajaye saaf-saaf dekh pa raha hu ki meri kaunsi baaton ne tujhe hurt kiya.",
    handwrittenNote: "12:17 AM, samajh aane ki raat",
    assetId: "listen-to-me-watercolor",
  },
  {
    id: "two-year-milestone",
    phase: "Phase VI • Two Years",
    dateLabel: "18 December 2026 • 2 Years",
    title: "Do Saal, Ek Safar, Ek Sachcha Dil",
    description:
      "Aaj 18 December 2026 ko do saal poore hote hain. Chahe beech mein kitne bhi ups and downs aaye ho, ye do saal mere liye hamesha ke liye special rahenge, aur aaj ye kitaab unhi do saalon ke naam hai.",
    handwrittenNote: "2 Years • 1000 Feelings • One Story",
    assetId: "heart-offering",
  },
];

export const WHAT_I_WISH_DIFFERENTLY = [
  {
    id: "listen-first",
    title: "Defend karne se pehle tujhe sunna",
    before: "Jab tu hurt hoti thi, me apni side prove karne lag jaata tha ki mera intention galat nahi tha.",
    after: "Mujhe pehle tera dard samajhna chahiye tha, kyunki jab kisi ko chot lagti hai, tab explanation se pehle empathy zaroori hoti hai.",
  },
  {
    id: "calm-reactions",
    title: "Overthinking ko gusse ya silence mein na badalna",
    before: "Meri overthinking aur insecurity kabhi-kabhi aisi reactions ban jaati thi jo tujhe suffocate ya hurt karti thi.",
    after: "Mujhe apni anxieties ko khud handle karna seekhna chahiye tha, na ki unka bojh tere upar daalna.",
  },
  {
    id: "respect-space",
    title: "Tere emotions aur space ko halka na lena",
    before: "Kai baar jab tu upset hoti thi, maine cheezon ko jaldi sort karne ke chakkar mein teri feelings ko rush kiya.",
    after: "Har insaan ko apni baat aur apna waqt chahiye hota hai, tujhe bina pressure ke mehsoos karne ki azaadi milni chahiye thi.",
  },
  {
    id: "consistency",
    title: "Sirf sorry kehna nahi, behaviour badalna",
    before: "Pehle kai baar sorry bolne ke baad bhi wahi patterns repeat ho jaate the.",
    after: "Ek sachchi maafi tabhi maani jaati hai jab uske baad insaan ka behaviour khud badla hua dikhe.",
  },
];

export const DESERVED_PILLARS: DeservedPillar[] = [
  {
    id: "respect",
    title: "Respect",
    subtitle: "Har haal mein, har mood mein",
    paragraphs: [
      "Muskaan, tu har din is baat ki haqdaar thi ki teri baat, teri pasand aur teri boundaries ko bina kisi sawal ke respect mile. Jab tu kuch kehti hai, toh woh sirf ek random opinion nahi hota, woh tera dil hota hai jo bol raha hota hai.",
      "Mujhe samajh aaya hai ki pyaar mein izzat kabhi optional nahi hoti. Chahe humari kisi baat par behes hi kyun na ho rahi ho, lafzon ka lehaaz aur saamne wale ki dignity kabhi kam nahi honi chahiye.",
    ],
    reflectionNote: "Izzat sirf achhe dino mein nahi, mushkil dino mein dikhti hai.",
  },
  {
    id: "trust",
    title: "Trust",
    subtitle: "Shak aur darr se azaad bharosa",
    paragraphs: [
      "Ek healthy rishte mein bharosa hawa ki tarah hota hai, jab tak woh saaf hai, tab tak saans lena aasaan lagta hai. Meri overthinking aur insecurities kabhi bhi tere bharose par bhaari nahi padni chahiye thin.",
      "Tu ek aisi safe jagah deserve karti hai jahan tujhe har chhoti baat ke liye khud ko prove na karna pade, aur jahan bharosa baaton se nahi balki sukoon se mehsoos ho.",
    ],
    reflectionNote: "Trust maanga nahi jaata, roz apne behaviour se banaya jaata hai.",
  },
  {
    id: "security",
    title: "Emotional Security",
    subtitle: "Woh ehsaas ki tu akeli nahi hai",
    paragraphs: [
      "Jab koi apni feelings bataye, toh use ye darr nahi hona chahiye ki uski baat ko galat samjha jaayega ya uska mazaak ban jaayega. Tujhe mere paas woh sukoon milna chahiye tha jahan tu bina soche apna dil halka kar sake.",
      "Emotional security ka matlab sirf saath rehna nahi hai, iska matlab hai ki saamne wale ko lage ki 'ye mera haath pakad ke rakhega, chahe baat kitni bhi mushkil ho'.",
    ],
    reflectionNote: "Tere dil ko safe feel karwana meri zimmedari thi.",
  },
  {
    id: "reassurance",
    title: "Reassurance",
    subtitle: "Bina maange milne wala bharosa",
    paragraphs: [
      "Kuch baatein kehni padti hain, aur kuch baatein bina maange samajh leni chahiye. Jab tu low feel kare ya kisi baat se pareshan ho, toh tujhe reassurance maangne ki zaroorat nahi padni chahiye thi.",
      "Tujhe ye hamesha pata hona chahiye tha ki tu mere liye kitni zaroori hai, sirf special dino par nahi, balki un aam thake hue dino mein bhi.",
    ],
    reflectionNote: "Ek sachcha 'Me hu na' bahut kuch badal sakta hai.",
  },
  {
    id: "communication",
    title: "Honest Communication",
    subtitle: "Chup rehne aur bhaagne ke bajaye baat karna",
    paragraphs: [
      "Mushkil waqt mein chup ho jaana ya baat taal dena kabhi solution nahi hota. Tujhe ek aisa partner milna chahiye tha jo uncomfortable baaton se bhaage nahi, balki shaanti se baith kar unhe suljhaaye.",
      "Sachchi baat kehna, aur sachchi baat sunne ka jigra rakhna, ye dono cheezein tu deserve karti thi.",
    ],
    reflectionNote: "Silence se zyada zaroori hai sahi tareeke se baat karna.",
  },
  {
    id: "consistency",
    title: "Consistency",
    subtitle: "Sirf do din ka josh nahi, roz ka saath",
    paragraphs: [
      "Kisi ko ek din bahut special feel karwana aasaan hota hai, par asli pyaar roz ke chhote efforts mein hota hai. Tu sirf temporary promises ki nahi, balki ek steady aur consistent care ki haqdaar thi.",
      "Aaj kuch kehna aur kal wahi bhool jaana, ye kisi bhi insaan ka bharosa tod deta hai. Tujhe hamesha ek jaisa sachcha effort milna chahiye tha.",
    ],
    reflectionNote: "Consistency hi sabse bada proof hoti hai.",
  },
  {
    id: "patience",
    title: "Patience",
    subtitle: "Tere har mood aur waqt ke saath sabr",
    paragraphs: [
      "Jab tu naraz hoti thi ya kisi baat ko samajhne mein waqt leti thi, toh mujhe jaldbazi nahi dikhani chahiye thi. Sabr ka matlab hota hai ki agar saamne wala hurt hai, toh uske theek hone tak pyaar se intezaar karna.",
      "Mere har reaction mein thoda zyada sabr hota, toh shayad bahut saari chhoti baatein itni badi kabhi nahi banti.",
    ],
    reflectionNote: "Sabr wahi karta hai jo sach mein rishte ki kadar karta hai.",
  },
  {
    id: "understanding",
    title: "Understanding",
    subtitle: "Lafzon ke peeche ka dil padhna",
    paragraphs: [
      "Sabse zaroori cheez jo tu deserve karti thi woh thi samajh, bina judge kiye, bina defend kiye, sirf ye samajhna ki tere dil par kya guzar rahi hai.",
      "Teri khamoshi, tera gussa, teri thakan, sab kuch kuch keh raha hota hai. Aur aaj me dil se maanta hu ki tujhe woh understanding har kadam par milni chahiye thi.",
    ],
    reflectionNote: "Samajhne wala mile, toh aadha dard wahin kam ho jaata hai.",
  },
];

export const PROMISES_LIST: PromiseItem[] = [
  {
    id: "p1",
    number: "01",
    title: "I will listen before defending myself.",
    commitment:
      "Jab tu apni koi takleef ya narazgi batayegi, toh me pehle apni safai dene ke bajaye poori baat shaanti se sununga.",
    actionExample:
      "Koi interruption nahi, koi 'par maine toh aisa nahi socha tha' nahi, pehle sirf tera point of view samajhna.",
    handwrittenMargin: "Pehle sunna, baad mein bolna.",
  },
  {
    id: "p2",
    number: "02",
    title: "I will communicate instead of disappearing.",
    commitment:
      "Kisi bhi fight ya stress ke time gayab hokar tujhe overthink karne ke liye akela nahi chhodunga.",
    actionExample:
      "Agar mujhe thoda waqt chahiye bhi hoga, toh clearly batakar aunga, bina tujhe hang mein chhode.",
    handwrittenMargin: "No silent treatment.",
  },
  {
    id: "p3",
    number: "03",
    title: "I will respect your boundaries.",
    commitment:
      "Teri personal space, tere decisions aur teri 'no' ko bina kisi emotional pressure ke poori tarah respect karunga.",
    actionExample:
      "Jab tujhe time ya space chahiye ho, toh us par gussa karne ke bajaye tera saath dunga.",
    handwrittenMargin: "Love = Freedom + Respect.",
  },
  {
    id: "p4",
    number: "04",
    title: "I will not use insecurity as an excuse to control you.",
    commitment:
      "Apne darr ya overthinking ko kabhi tere upar restrictions ya guilt ka roop nahi lene dunga.",
    actionExample:
      "Apni insecurities par khud kaam karunga aur unhe teri azaadi ke beech nahi aane dunga.",
    handwrittenMargin: "Trust > Fear.",
  },
  {
    id: "p5",
    number: "05",
    title: "I will work on my reactions.",
    commitment:
      "Gussey, irritation ya panic mein turant react karne ke bajaye ek gehri saans lekar sochunga ki mere words ka asar kya hoga.",
    actionExample:
      "Heated moment mein tone aur words dono ko control rakhna meri zimmedari hogi.",
    handwrittenMargin: "Pause before reacting.",
  },
  {
    id: "p6",
    number: "06",
    title: "I will not repeatedly make promises without action.",
    commitment:
      "Sirf moment ko shaant karne ke liye bade-bade waade nahi karunga, jo bolunga use roz ke behaviour mein dikhaunga.",
    actionExample:
      "Kam bolna aur zyada karke dikhana, taaki tujhe baar-baar ek hi cheez yaad na dilani pade.",
    handwrittenMargin: "Actions speak louder.",
  },
  {
    id: "p7",
    number: "07",
    title: "I will respect your time and emotions.",
    commitment:
      "Tere waqt, teri energy aur tere emotions ko kabhi taken for granted nahi lunga.",
    actionExample:
      "Agar tu thaki hai ya kisi baat se hurt hai, toh use 'overreacting' bolkar kabhi dismiss nahi karunga.",
    handwrittenMargin: "Your feelings are always valid.",
  },
  {
    id: "p8",
    number: "08",
    title: "I will accept responsibility when I make a mistake.",
    commitment:
      "Jab meri galti hogi, toh ghumane-firane ya blame shift karne ke bajaye seedha accept karunga.",
    actionExample:
      "'Haan meri galti thi, aur me ispar kaam karunga', bina ego ke, bina kisi 'lekin' ke.",
    handwrittenMargin: "Accountability over ego.",
  },
];

export const LITTLE_THINGS: LittleThingItem[] = [
  {
    id: "lt1",
    category: "joke",
    title: "Madam Ki Court",
    detail: "Jahan Vandan bina kisi saboot ke pehle se hi guilty maana jaata hai, aur phir bhi uski taraf se cute sa 'maff karde motti' aata hai.",
    note: "Case status: Always pending",
  },
  {
    id: "lt2",
    category: "habit",
    title: "Tera Cute Sa Gussa",
    detail: "Jab tu gussa hone ki poori koshish karti hai, par andar se ek chhoti si smile chhupane mein fail ho jaati hai.",
    note: "My favourite expression",
  },
  {
    id: "lt3",
    category: "conversation",
    title: "12:17 AM Wali Baatein",
    detail: "Raat ko jab poori duniya so rahi hoti hai aur hum dono bina kisi topic ke zindagi bhar ki baatein kar lete hain.",
    note: "Best hours of the day",
  },
  {
    id: "lt4",
    category: "moment",
    title: "Romantic Banne Ke Side Effects",
    detail: "Jab me koi bahut filmy line maarne ki koshish karta hu aur uska end hamesha hum dono ki hansi par hota hai.",
    note: "Comedy > Filmy hero",
  },
  {
    id: "lt5",
    category: "habit",
    title: "Screen Pe Tera Naam",
    detail: "Chahe din kitna bhi boring ya hectic ho, phone par tera ek notification poora mood change kar deta hai.",
    note: "Favourite notification",
  },
  {
    id: "lt6",
    category: "joke",
    title: "Alag Universe Ka Logic",
    detail: "Kabhi-kabhi hum dono ki ladai is baat par hoti hai ki kisne baat zyada pyaar se nahi kahi, aur end mein dono has padte hain.",
    note: "100% our logic",
  },
];

export const RELATIONSHIP_STATS = [
  {
    value: "2 Years",
    label: "Dec 18, 2024  to  Dec 18, 2026",
    detail: "Do saal ka safar, seekh aur yaadein",
  },
  {
    value: "730 Days",
    label: "Of Stories & Realizations",
    detail: "Har din mein kuch naya seekhne ko mila",
  },
  {
    value: "13 Chapters",
    label: "Written From Scratch",
    detail: "Bina kisi template ke, sirf tere liye",
  },
  {
    value: "1001",
    label: "Things You Are To Me",
    detail: "1000 reasons + 1 dil se apology",
  },
  {
    value: "5 Envelopes",
    label: "Open When...",
    detail: "Tere har mood ke liye ek alag khat",
  },
  {
    value: "1 Promise",
    label: "Accountability Over Words",
    detail: "Koi pressure nahi, sirf sachcha badlaav",
  },
];
