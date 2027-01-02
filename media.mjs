import { copyFileSync, mkdirSync } from 'node:fs'

// Only these approved cards are published. Do not copy the full archive.
const cards = {
  primary: ['51-50','AEIS · Primary 2 entry at Boon Lay Garden Primary School','AEIS · Boon Lay Garden Primary School တွင် မူလတန်း ၂ ဝင်ခွင့်ရခဲ့သည်။'],
  secondary: ['51-43','AEIS · Secondary 2 entry at Serangoon Garden Secondary School','AEIS · Serangoon Garden Secondary School တွင် အလယ်တန်း ၂ ဝင်ခွင့်ရခဲ့သည်။'],
  supplementary: ['51-47','S-AEIS · Secondary 1 entry at Jurong Secondary School','S-AEIS · Jurong Secondary School တွင် အလယ်တန်း ၁ ဝင်ခွင့်ရခဲ့သည်။'],
  writing: ['52-46','A student describes how regular practice helped her write answers to open-ended science questions.','သိပ္ပံမေးခွန်းတွေကို ကိုယ်ပိုင်စကားလုံးတွေနဲ့ ရေးဖြေနိုင်ဖို့ ပုံမှန်လေ့ကျင့်ခဲ့ပုံကို ပြောပြထားပါတယ်။'],
  maths: ['52-40','Breaking difficult ideas into smaller steps helped this student with maths and science.','ခက်ခဲတဲ့ အကြောင်းအရာတွေကို အဆင့်လိုက်ခွဲရှင်းပေးလို့ သင်္ချာနဲ့ သိပ္ပံကို ပိုနားလည်လာခဲ့ပါတယ်။'],
  science: ['52-51','A student recalls how a patient teacher helped him keep working at science.','ဆရာက စိတ်ရှည်ရှည် သင်ပေးလို့ သိပ္ပံကို ဆက်လေ့လာဖြစ်ခဲ့ပုံပါ။'],
  lessons: ['52-53','A secondary student remembers the encouragement he received in maths and English.','သင်္ချာနဲ့ အင်္ဂလိပ်စာ သင်ယူစဉ် ဆရာတွေက အားပေးခဲ့ပုံကို ပြောပြထားပါတယ်။'],
  vocabulary: ['52-54','Learning new phrases helped this student find the words she needed for speaking and writing.','စကားစုအသစ်တွေ လေ့လာရင်း အပြောနဲ့ အရေးမှာ ပိုသုံးတတ်လာခဲ့ပါတယ်။'],
  english: ['51-34','Cambridge English Qualifications · Overall score of 129, with 142 in speaking.','Cambridge English Qualifications · စုစုပေါင်းရမှတ် ၁၂၉၊ အပြောစွမ်းရည် ရမှတ် ၁၄၂။']
}
export const groups = {
  science:['writing','maths','science'],
  entry:['primary','supplementary','secondary'],
  language:['vocabulary','lessons','english']
}
export function copyMedia() {
  mkdirSync('dist/media',{recursive:true})
  for(const [key,[suffix]] of Object.entries(cards)) {
    copyFileSync(`public/Student Testimonial/photo_2025-09-22_12-${suffix}.jpg`,`dist/media/${key}.jpg`)
  }
  copyFileSync('public/videos/CANDELLAR Video.mp4','dist/media/students.mp4')
  copyFileSync('public/interviews.jpg','dist/media/interviews.jpg')
}

export function gallery(keys,t,icon) {
  return '<div class="stories">'+keys.map(key=>{
    const [,en,my]=cards[key]
    const src='/media/'+key+'.jpg'
    return `<a class="story" href="${src}"><img alt="" width="1080" height="1080" loading="lazy" decoding="async" src="${src}">
      <span>${t(en,my)}</span><strong>${t('View full size','ပုံကြီးကြည့်ရန်')} ${icon}</strong></a>`
  }).join('')+'</div>'
}
