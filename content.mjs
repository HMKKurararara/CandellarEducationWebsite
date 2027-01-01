// Public information only. Keep each English value paired with its Burmese translation.
export const contact = {
  whatsapp: '6596344183', messenger: '109607668260712',
  email: 'contact@candellarsg.com', myanmar: '959988434188',
  get sgPhone(){ return '+'+this.whatsapp.replace(/^(..)(....)(....)$/, '$1 $2 $3') },
  get mmPhone(){ return '+'+this.myanmar.replace(/^(..)(.)(...)(......)$/, '$1 $2 $3 $4') },
  sgOffice: '8 Somapah Road, #01-310, Singapore 487372',
  mmOffice: 'Pho Yarzar Street, North Dagon, Yangon, Myanmar'
}

export const programmes = [
  {
    id:'aeis', slug:'aeis-s-aeis', icon:'school', tone:'gold',
    name:['AEIS & S-AEIS','AEIS နှင့် S-AEIS'],
    title:['AEIS & S-AEIS preparation for Singapore schools','စင်ကာပူကျောင်းဝင်ခွင့်အတွက် AEIS နှင့် S-AEIS ပြင်ဆင်မှု'],
    intro:['Plan for Singapore school entry with a level check, English support and timed maths practice.','အရည်အချင်းစစ်ဆေးပြီး အင်္ဂလိပ်စာနှင့် သင်္ချာကို အချိန်သတ်မှတ်၍ လေ့ကျင့်ပါ။'],
    steps:[
      ['Start with the intended entry year and school level. We check which maths topics and English skills need attention.','ကျောင်းတက်လိုသည့်နှစ်နှင့် အတန်းကို အရင်ပြောပြပါ။ သင်္ချာနှင့် အင်္ဂလိပ်စာတွင် လိုအပ်ချက်များကို စစ်ဆေးပေးပါမည်။'],
      ['For primary entry, check the required Cambridge English Qualification and score with MOE before applying. We help with English preparation and Singapore maths.','မူလတန်းဝင်ခွင့်အတွက် လိုအပ်သည့် Cambridge English စာမေးပွဲနှင့် အမှတ်ကို MOE တွင် စစ်ဆေးပါ။ အင်္ဂလိပ်စာနှင့် စင်ကာပူသင်္ချာကို ပြင်ဆင်ပေးပါသည်။'],
      ['For secondary entry, prepare for English and Mathematics. Practise reading questions under time pressure, then revisit mistakes with a teacher.','အလယ်တန်းအတွက် အင်္ဂလိပ်စာနှင့် သင်္ချာကို လေ့ကျင့်ပါ။ အချိန်ကန့်သတ်၍ မေးခွန်းဖြေပြီး ဆရာနှင့်အတူ အမှားများကို ပြန်လည်သုံးသပ်ပါ။']
    ],
    question:['Is S-AEIS the right route for my child?','S-AEIS ကို ဖြေသင့်ပါသလား။'],
    answer:['S-AEIS is a supplementary exercise with fewer entry levels. Check the current age, level and application rules below. Ask about intensive preparation if time is short. Only MOE decides placement.','S-AEIS သည် ဝင်ခွင့်ဖြေလို့ရသော အတန်းအရေအတွက် ပိုနည်းသည့် ဖြည့်စွက်စာမေးပွဲ ဖြစ်ပါသည်။ အသက်၊ အတန်းနှင့် လျှောက်လွှာစည်းကမ်းများကို အောက်တွင် စစ်ဆေးပါ။ ကျောင်းနေရာချထားမှုကို MOE ကသာ ဆုံးဖြတ်ပါသည်။'],
    links:[['MOE · AEIS','https://www.moe.gov.sg/international-students/aeis'],['MOE · S-AEIS','https://www.moe.gov.sg/international-students/s-aeis']]
  },
  {
    id:'math', slug:'singapore-math', icon:'math', tone:'mint',
    name:['Singapore Math','စင်ကာပူသင်္ချာ'],
    title:['Singapore Math for primary students','မူလတန်းအတွက် စင်ကာပူသင်္ချာ'],
    intro:['Turn tricky word problems into bar models and explain why each step works.','စာပုစ္ဆာများကို ဘားပုံစံဖြင့် ပုံဖော်ပြီး တစ်ဆင့်ချင်း နားလည်အောင် သင်ယူပါ။'],
    steps:[
      ['We use a placement check to recommend one of six levels. Your child can start where the work makes sense.','ကလေး၏ လက်ရှိအရည်အချင်းကို စစ်ဆေးပြီး အဆင့် ၆ ဆင့်ထဲမှ သင့်တော်သည့်အဆင့်ကို ရွေးပေးပါသည်။'],
      ['In a small group, the teacher models one problem. Students draw the quantities, choose an operation and explain their reasoning on a new question.','အုပ်စုငယ်တွင် ဆရာက နမူနာပြပေးပါသည်။ ကလေးက ပုံဆွဲ၍ တွက်နည်းကို ရွေးချယ်ပြီး ပုစ္ဆာအသစ်ကို ကိုယ်တိုင်ရှင်းပြရပါမည်။'],
      ['Short chapter tests show what has stuck. Parents get feedback on strengths, gaps and a useful next exercise at home.','အခန်းဆုံးစစ်ဆေးမှုများ ပြုလုပ်ပြီး အားသာချက်၊ လိုအပ်ချက်နှင့် အိမ်တွင် ထပ်လေ့ကျင့်ရန် မိဘများကို ပြောပြပေးပါသည်။']
    ],
    question:['Can two rectangles have the same perimeter but different areas?','ထောင့်မှန်စတုဂံနှစ်ခုရဲ့ ပတ်လည်အနား တူပြီး ဧရိယာ ကွာနိုင်ပါသလား။'],
    answer:['Draw a 6 cm × 2 cm rectangle and a 5 cm × 3 cm rectangle. Both measure 16 cm around the outside. Count the squares inside and you get 12 cm² and 15 cm².','၆ × ၂ စင်တီမီတာနှင့် ၅ × ၃ စင်တီမီတာ ပုံနှစ်ခု ဆွဲကြည့်ပါ။ ပတ်လည်အနား ၁၆ စင်တီမီတာစီ တူပေမဲ့ ဧရိယာက ၁၂ နှင့် ၁၅ စတုရန်းစင်တီမီတာ ဖြစ်ပါတယ်။']
  },
  {
    id:'english', slug:'english-academy', icon:'book', tone:'rose',
    name:['English Academy','အင်္ဂလိပ်စာ'],
    title:['English reading, writing and Cambridge exam prep','အင်္ဂလိပ်စာ အဖတ်၊ အရေးနှင့် Cambridge စာမေးပွဲပြင်ဆင်မှု'],
    intro:['Build everyday English, focus on reading or writing, or prepare for Cambridge KET and PET.','အင်္ဂလိပ်စာစွမ်းရည် လေးမျိုး၊ အဖတ်၊ အရေးနှင့် Cambridge KET၊ PET အတွက် လေ့ကျင့်ပါ။'],
    steps:[
      ['Academic Reading Level 1 covers A2–B1 comprehension. Children practise spotting the main idea and backing up an answer with a line from the text.','Academic Reading Level 1 (A2–B1) တွင် အဓိကဆိုလိုရင်းကို ရှာဖွေပြီး စာပိုဒ်ထဲမှ အထောက်အထားဖြင့် ဖြေဆိုတတ်အောင် လေ့ကျင့်ပါသည်။'],
      ['Academic Writing Level 2 runs for 12 weeks. Students build a paragraph around one clear idea, add details and revise a first draft.','Academic Writing Level 2 တွင် ၁၂ ပတ်ကြာ စာပိုဒ်တည်ဆောက်ခြင်း၊ အချက်အလက်ထည့်ခြင်းနှင့် မူကြမ်းပြင်ဆင်ခြင်းတို့ကို လေ့ကျင့်ပါသည်။'],
      ['Choose four-skills English for regular practice or ask about A2 Key (KET) and B1 Preliminary (PET). Our PET plan covers reading, writing, listening and speaking over 24 weeks.','ပုံမှန်အတန်းအတွက် စွမ်းရည်လေးမျိုး သင်တန်းရှိပါသည်။ A2 Key (KET) နှင့် B1 Preliminary (PET) အကြောင်း မေးနိုင်ပါသည်။ PET အတွက် ၂၄ ပတ်ကြာ လေ့ကျင့်ပါသည်။']
    ],
    question:['My child speaks confidently but struggles to write. Where should we start?','စကားပြောကောင်းပေမဲ့ စာရေးရခက်ရင် ဘယ်ကစရမလဲ။'],
    answer:['Ask them to describe their favourite place in three sentences. If they have plenty to say but cannot organise it on paper, ask us for a writing level check.','ကြိုက်နှစ်သက်တဲ့ နေရာတစ်ခုအကြောင်း စာကြောင်းသုံးကြောင်း ရေးခိုင်းကြည့်ပါ။ ပြောစရာရှိပေမဲ့ အစီအစဉ်တကျ မရေးနိုင်သေးလျှင် စာရေးစွမ်းရည် စစ်ဆေးရန် ဆက်သွယ်ပါ။']
  },
  {
    id:'tuition', slug:'singapore-tuition', icon:'pencil', tone:'blue',
    name:['Singapore Tuition','စင်ကာပူ ကျူရှင်'],
    title:['Primary & secondary tuition in Singapore','စင်ကာပူ မူလတန်းနှင့် အလယ်တန်း ကျူရှင်'],
    intro:['Get help with schoolwork and exam questions in a small group or one-to-one with a tutor.','ကျောင်းစာနှင့် စာမေးပွဲအတွက် အုပ်စုငယ်ဖြင့်ဖြစ်စေ တစ်ဦးချင်းဖြစ်စေ သင်ယူနိုင်ပါသည်။'],
    steps:[
      ['Primary 5 and 6 students can work on maths reasoning and science explanations ahead of the PSLE.','P5 နှင့် P6 ကျောင်းသားများအတွက် PSLE မတိုင်မီ သင်္ချာနှင့် သိပ္ပံဘာသာရပ်များကို လေ့ကျင့်နိုင်ပါသည်။'],
      ['For Secondary 1 and 2, bring a chapter from school. We can help connect a new topic in maths or science to what your child already knows.','Sec 1 နှင့် Sec 2 အတွက် ကျောင်းတွင် သင်နေသည့် သင်္ချာ သို့မဟုတ် သိပ္ပံသင်ခန်းစာကို ပြောပြပါ။ အခြေခံမှ ဆက်စပ်သင်ကြားပေးပါသည်။'],
      ['For upper secondary, tell us the subject level and track. Ask about Additional Mathematics, Physics, Chemistry or Biology and Singapore-Cambridge SEC preparation.','အထက်တန်းအတွက် ဘာသာရပ်နှင့် အဆင့်ကို ပြောပြပါ။ Additional Mathematics၊ Physics၊ Chemistry၊ Biology နှင့် SEC ပြင်ဆင်မှုကို မေးမြန်းနိုင်ပါသည်။']
    ],
    question:['Should we ask for a group or individual tuition?','အုပ်စုငယ်နဲ့ တစ်ဦးချင်း ဘယ်လိုရွေးရမလဲ။'],
    answer:['A group works well when the pace and chapter match school. Ask for one-to-one support for a specific gap, an unusual timetable or a different syllabus. Tell us if you prefer online or in-person lessons.','သင်ခန်းစာနှင့် သင်နှုန်း ကိုက်ညီလျှင် အုပ်စုငယ်ကို ရွေးနိုင်ပါသည်။ သီးသန့်လိုအပ်ချက် သို့မဟုတ် အချိန်ညှိရန်ရှိလျှင် တစ်ဦးချင်းအတန်းကို မေးမြန်းပါ။'],
    links:[['MOE · Singapore-Cambridge SEC','https://cos.moe.gov.sg/2026-announcements/']]
  },
  {
    id:'ai',slug:'ai-academy',icon:'spark',tone:'gold',
    name:['AI Academy','AI သင်တန်း'],
    title:['AI classes for kids and teens','ကလေးများနှင့် လူငယ်များအတွက် AI သင်တန်း'],
    intro:['Explore how AI learns, test its mistakes and build a small project your child can explain.','AI အလုပ်လုပ်ပုံကို စူးစမ်းပြီး ကိုယ်တိုင်ရှင်းပြနိုင်သည့် ပရောဂျက်တစ်ခု ဖန်တီးပါ။'],
    steps:[
      ['Start with the basics of giving clear instructions, checking answers and keeping personal details private.','ညွှန်ကြားချက် ရေးနည်း၊ အဖြေစစ်နည်းနှင့် ကိုယ်ရေးအချက်အလက်များကို ကာကွယ်နည်းမှ စတင်ပါသည်။'],
      ['In the Smart Vision project for ages 9–15, learners use examples of objects to train a simple image classifier. No previous coding experience is needed.','အသက် ၉ မှ ၁၅ နှစ်အတွက် Smart Vision တွင် ပစ္စည်းပုံများကို ခွဲခြားတတ်ရန် AI ကို လေ့ကျင့်ပေးရပါမည်။ ကုဒ်ရေးတတ်ရန် မလိုပါ။'],
      ['Test the model with a new example, change the training examples and explain what improved. Ask the team about the next intake.','ပုံအသစ်ဖြင့် စမ်းသပ်ပြီး ဘာတွေ ပြင်ဆင်လိုက်လို့ ပိုကောင်းလာသလဲ ရှင်းပြရပါမည်။ နောက်တစ်ကြိမ် ဖွင့်မည့်ရက်ကို မေးမြန်းနိုင်ပါသည်။']
    ],
    question:['Can a computer tell a pencil from a spoon?','ခဲတံနဲ့ ဇွန်းကို ကွန်ပျူတာက ခွဲခြားတတ်မလား။'],
    answer:['If every pencil photo has a blue background, the model may learn the colour instead of the shape. Swap the backgrounds and see whether the answer changes.','ခဲတံပုံတိုင်း နောက်ခံအပြာဖြစ်နေရင် ပုံသဏ္ဌာန်အစား နောက်ခံအရောင်ကို မှတ်မိနိုင်ပါတယ်။ နောက်ခံပြောင်းပြီး ထပ်စမ်းကြည့်ပါ။']
  },
  {
    id:'guidance', slug:'school-admissions', icon:'map',tone:'mint',
    name:['School Guidance','ကျောင်းရွေးချယ်ရေး'],
    title:['School admissions guidance for Myanmar families','မြန်မာမိသားစုများအတွက် ကျောင်းဝင်ခွင့် လမ်းညွှန်မှု'],
    intro:['Compare school options, entry requirements and application steps before planning a move.','ကျောင်းပြောင်းရန် မစီစဉ်မီ ကျောင်းရွေးချယ်မှု၊ ဝင်ခွင့်နှင့် လျှောက်ထားပုံကို ဆွေးနွေးပါ။'],
    steps:[
      ['Tell us your child’s current curriculum, preferred destination and intended start year.','လက်ရှိသင်ရိုး၊ သွားလိုသည့်နိုင်ငံနှင့် ကျောင်းစတက်မည့်နှစ်ကို ပြောပြပါ။'],
      ['Compare the Singapore mainstream route with international school options. Ask which language requirements and assessments apply.','စင်ကာပူအစိုးရကျောင်းနှင့် နိုင်ငံတကာကျောင်းတို့၏ ဘာသာစကားလိုအပ်ချက်နှင့် ဝင်ခွင့်စစ်ဆေးပုံကို နှိုင်းယှဉ်ပါ။'],
      ['Make a checklist for school enquiries, documents and deadlines. Confirm each requirement with the school or admissions authority.','လိုအပ်သောစာရွက်စာတမ်းများနှင့် နောက်ဆုံးရက်များကို စာရင်းပြုစု၍ သက်ဆိုင်ရာကျောင်းနှင့် အတည်ပြုပါ။']
    ],
    question:['Does a consultation secure a school place?','ဆွေးနွေးပြီးရင် ကျောင်းဝင်ခွင့် သေချာပါသလား။'],
    answer:['No. We help you prepare and compare options. Schools and admissions authorities decide who receives an offer.','ဝင်ခွင့်အတွက် ပြင်ဆင်ရာတွင် ကူညီပေးပါသည်။ ကျောင်းဝင်ခွင့်ကို သက်ဆိုင်ရာကျောင်းနှင့် တာဝန်ရှိသူများကသာ ဆုံးဖြတ်ပါသည်။']
  }
]

export const classes = [
  {id:'chem',slug:'sec-4-chemistry',name:'Sec 4 Chemistry',code:'CHEM',day:['Saturday','စနေနေ့'],time:'5:00–6:30 pm',mmTime:'3:30–5:00 pm',tone:'blue',icon:'flask',
   question:['What’s missing from H₂ + O₂ → H₂O?','H₂ + O₂ → H₂O မှာ ဘာလိုနေလဲ။'],
   answer:['Count the oxygen atoms. There are two on the left and one on the right. Change the numbers in front of the formulas to balance both elements. The result is 2H₂ + O₂ → 2H₂O.','ဘယ်ဘက်မှာ အောက်ဆီဂျင်အက်တမ် နှစ်လုံး၊ ညာဘက်မှာ တစ်လုံး ရှိပါတယ်။ ဖော်မြူလာရှေ့က ကိန်းတွေကို ပြောင်းညှိရင် 2H₂ + O₂ → 2H₂O ရပါတယ်။']},
  {id:'bio',slug:'sec-4-biology',name:'Sec 4 Biology',code:'BIO',day:['Sunday','တနင်္ဂနွေနေ့'],time:'2:30–4:00 pm',mmTime:'1:00–2:30 pm',tone:'mint',icon:'leaf',
   question:['Why does a plant wilt when the soil dries out?','မြေကြီးခြောက်သွားရင် အပင်က ဘာလို့ ညှိုးသွားတာလဲ။'],
   answer:['When roots take up less water than the plant loses, cells lose water and turgor pressure falls. The softer tissues lose support, so leaves droop.','အပင်က ဆုံးရှုံးတဲ့ရေပမာဏထက် အမြစ်က စုပ်ယူတဲ့ရေ နည်းလာရင် ဆဲလ်ထဲမှာ ရေလျော့ပြီး ဖိအားကျသွားပါတယ်။ အထောက်အပံ့နည်းလာလို့ အရွက်တွေ ညှိုးကျသွားပါတယ်။']}
]
