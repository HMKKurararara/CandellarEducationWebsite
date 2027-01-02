import { copyMedia, groups, gallery } from './media.mjs'
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync } from 'node:fs'
import { programmes, classes, contact } from './content.mjs'

const read = path => readFileSync(path, 'utf8')
const icons = JSON.parse(read('icons.json'))
const origin = 'https://www.candellarsg.com'
const preview = process.env.VERCEL_ENV === 'preview'
const esc = text => text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const urls = []
const org = {
  '@type': 'EducationalOrganization', '@id': origin+'/#school', name:'Candellar Education',
  url:origin+'/', logo:origin+'/brand/logo-primary.png', email:contact.email,
  areaServed:['Singapore','Myanmar'],
  contactPoint:[contact.whatsapp,contact.myanmar].map(number=>({
    '@type':'ContactPoint',telephone:'+'+number,contactType:'Admissions',availableLanguage:['en','my']
  }))
}
rmSync('dist',{recursive:true,force:true})
mkdirSync('dist/brand',{recursive:true})
copyMedia()
for (const asset of ['site.js','site.css','bulb.png','brand/logo-primary.png','learn-600.webp','learn-1200.webp','share.jpg','favicon.ico']) {
  copyFileSync('public/'+asset,'dist/'+asset)
}

function renderLanguage(lang) {
  const my = lang === 'my'
  const t = (en,mm) => my ? mm : en
  const pick = pair => t(...pair)
  const path = (slug='',burmese=my) => (burmese?'/my':'')+(slug?'/'+slug:burmese?'':'/')
  const home = path()
  const brand = `<a class="brand" lang="en" href="${home}"><img src="/bulb.png" alt="" width="47" height="47"><span>Candellar<small>Education</small></span></a>`
  const link = (href,label,cls='')=>`<a href="${esc(href)}" class="${cls}">${label}</a>`
  const cta = (href,text,cls='')=>link(href,text+icons.arrow,'btn '+cls)
  const label = (name)=>`<p class="label">${name}</p>`
  const badge = item => `<span class="badge ${item.tone}">${icons[item.icon]}</span>`
  const talk = t('Talk to us','ဆက်သွယ်ရန်')
  const all = t('Programmes','သင်တန်းများ')
  const weekend = t('Weekend classes','စနေ၊ တနင်္ဂနွေ အတန်းများ')
  const courseLink = p=>path(p.slug)
  const nav = [[home+'#programmes',all],[home+'#classes',weekend],[path('about'),t('About us','ကျွန်ုပ်တို့အကြောင်း')],[home+'#faq',t('FAQs','မေးလေ့ရှိသည်များ')]]
  const artwork = `<img class="art" fetchpriority="high" width="1200" height="960" src="/learn-1200.webp" srcset="/learn-600.webp 600w, /learn-1200.webp 1200w" sizes="(max-width: 810px) 95vw, (max-width: 1250px) 49vw, 620px" alt="">`
  const schedule = item=>`${pick(item.day)} · ${item.time} SGT`
  const question = (q,a)=>`<details><summary>${esc(q)}${icons.down}</summary><p>${esc(a)}</p></details>`

  function enquiry(item) {
    const code = item?.code || item?.id?.toUpperCase() || 'CLASS'
    const topic = item ? item.code ? item.name : pick(item.name) : t('a class recommendation','သင်တန်းရွေးချယ်မှု')
    const message = t(`${code} · Hi Candellar, could you advise me about ${topic}? Please share the next available times, fees and how to arrange a level check.`,
      `${code} · မင်္ဂလာပါ။ ${topic} အကြောင်း မေးမြန်းချင်ပါတယ်။ အတန်းချိန်၊ သင်တန်းကြေးနဲ့ အရည်အချင်းစစ်ဆေးပုံကို သိချင်ပါတယ်။`)
    return `<section class="contact" id="contact"><div class="wrap split">
      <div>${label(t('Parent enquiries','မိဘများအတွက်'))}<h2>${item?t('Ask about ','မေးမြန်းရန် · ')+esc(topic):t('Let’s find the right class.','သင့်တော်တဲ့ အတန်းကို အတူရွေးကြမယ်။')}</h2>
      <p>${t('Tell us your child’s year, current topic and preferred lesson times. We’ll check the class fit, fees and availability with you in English or Burmese.','ကလေး၏အတန်း၊ သင်ခန်းစာနှင့် အဆင်ပြေမည့်အချိန်ကို မြန်မာလိုဖြစ်စေ အင်္ဂလိပ်လိုဖြစ်စေ ပြောပြပါ။ အတန်းနှင့် သင်တန်းကြေးကို အတည်ပြုပေးပါမည်။')}</p>
      <small>${t('Parents and guardians only. Please leave out names, ID numbers and school records.','မိဘ သို့မဟုတ် အုပ်ထိန်းသူသာ ဆက်သွယ်ပါ။ ကလေးအမည်နှင့် ကိုယ်ရေးမှတ်တမ်းများ မပို့ပါနှင့်။')}</small></div>
      <div class="channels" data-code="${code}">
        ${link('https://m.me/'+contact.messenger+'?ref='+code,icons.chat+'<span>Messenger<small>'+t('Message us with ','စာပို့ရန် · ')+code+'</small></span>'+icons.up,'channel')}
        ${link('https://wa.me/'+contact.whatsapp+'?text='+encodeURIComponent(message),icons.phone+'<span>WhatsApp<small>'+contact.sgPhone+'</small></span>'+icons.up,'channel')}
        ${link('mailto:'+contact.email+'?subject='+encodeURIComponent(code+' | Candellar')+'&body='+encodeURIComponent(message),icons.mail+'<span>'+t('Email us','အီးမေးလ်')+'<small>'+contact.email+'</small></span>'+icons.up,'channel')}
        <details><summary>${t('Copy an enquiry for Messenger','မေးမြန်းရန်စာကို ကူးယူမယ်')} ${icons.down}</summary>
        <p class="draft">${esc(message)}</p><button class="copy" hidden>${icons.copy} ${t('Copy message','စာကူးရန်')}</button><span role="status"></span></details>
      </div></div></section>`
  }

  function page(slug,title,desc,body,{course=false,related=true,noindex=false}={}) {
    const url=origin+path(slug)
    const en=origin+path(slug,false), mm=origin+path(slug,true)
    if(!noindex) urls.push(url)
    const schema = {'@context':'https://schema.org','@graph':[org,{
      '@type':course?'Course':'WebPage',name:title,description:desc,url,inLanguage:lang,
      ...(course?{provider:{'@id':org['@id']}}:{publisher:{'@id':org['@id']}})
    }]}
    const switcher=related?link(path(slug,!my),icons.globe+'<span lang="'+t('my','en')+'">'+t('မြန်မာ','English')+'</span>','language'):''
    const fullTitle=esc(title)+' | Candellar Education'
    const head=`<!doctype html><html lang="${lang}"><head>
    <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${fullTitle}</title><meta name="description" content="${esc(desc)}">
    ${preview||noindex?'<meta name="robots" content="noindex,follow">':'<meta name="robots" content="max-image-preview:large">'}
    ${process.env.GOOGLE_SITE_VERIFICATION?`<meta name="google-site-verification" content="${esc(process.env.GOOGLE_SITE_VERIFICATION)}">`:''}
    <link rel="canonical" href="${url}">
    ${related?`<link rel="alternate" hreflang="en" href="${en}"><link rel="alternate" hreflang="my" href="${mm}"><link rel="alternate" hreflang="x-default" href="${en}">`:''}
    <meta property="og:type" content="website"><meta property="og:site_name" content="Candellar Education">
    <meta property="og:locale" content="${t('en_SG','my_MM')}"><meta property="og:title" content="${fullTitle}">
    <meta property="og:url" content="${url}"><meta property="og:description" content="${esc(desc)}">
    <meta property="og:image" content="${origin}/share.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
    <meta name="twitter:card" content="summary_large_image">
    <script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script>
    <link rel="icon" href="/bulb.png"><link rel="stylesheet" href="/site.css"><script defer src="/site.js"></script></head>`
    const header=`<header><div class="wrap bar">${brand}<nav id="nav">${nav.map(([u,a])=>link(u,a)).join('')}${link(home+"#contact",talk,"mobile-contact")}</nav>
      ${switcher}${link(slug==='privacy'||slug==='data-deletion'||noindex?home+'#contact':'#contact',icons.chat+talk,'btn small')}
      <button id="menu" hidden aria-label="${t('Menu','မီနူး')}" aria-expanded="false" aria-controls="nav">${icons.menu}${icons.close}</button></div></header>`
    const foot=`<footer><div class="wrap"><div class="locations">${brand}
      <div><b>Singapore</b><p>${contact.sgOffice}</p>${link('tel:+'+contact.whatsapp,contact.sgPhone)}</div>
      <div><b>Myanmar</b><p>${contact.mmOffice}</p>${link('tel:+'+contact.myanmar,contact.mmPhone)}</div>
      </div><div class="copyright"><span>© ${new Date().getUTCFullYear()} Candellar LLP · T24LL0696L</span> ${link(path('student-stories'),t('Student stories','ကျောင်းသားများ၏ အတွေ့အကြုံများ'))} ${link('/privacy','Privacy')} ${link('/data-deletion','Data deletion')}</div></div></footer>`
    const file='dist/'+(path(slug).slice(1)||'index')+'.html'
    mkdirSync(file.slice(0,file.lastIndexOf('/')),{recursive:true})
    writeFileSync(file,`${head}<body><a class="skip" href="#main">${t('Skip to content','အကြောင်းအရာသို့')}</a>${header}<main id="main">${body}</main>${foot}</body></html>`)
  }


  const storiesTitle=t('Student stories','ကျောင်းသားများ၏ အတွေ့အကြုံများ')
  const storyLink=cta(path('student-stories'),t('See student stories','အတွေ့အကြုံများ ဖတ်ရန်'))
  const video=`<video controls playsinline preload="none" width="1280" height="720" poster="/media/interviews.jpg" aria-label="${t('Candellar student interviews','ကျောင်းသားများနှင့် တွေ့ဆုံမေးမြန်းမှု')}">
    <source src="/media/students.mp4" type="video/mp4"><a href="/media/students.mp4">${t('Watch video','ဗီဒီယိုကြည့်ရန်')}</a></video>`
  const interview=(full=false)=>`<section class="tint section"><div class="wrap split interviews"><div>${label(t('Student interviews · 1 min 17 sec','တွေ့ဆုံမေးမြန်းမှု · ၁ မိနစ် ၁၇ စက္ကန့်'))}
    ${full?'<h1>'+storiesTitle+'</h1>':'<h2>'+t('What makes a lesson click?','သင်ခန်းစာကို ဘယ်လို နားလည်လာသလဲ။')+'</h2>'}
    <p>${t('Hear students describe how their teachers explain a difficult idea, what they enjoy in class and what they hope to do next.','ခက်တဲ့အကြောင်းအရာတွေကို ဆရာတွေ ဘယ်လိုရှင်းပြပေးလဲ၊ အတန်းထဲမှာ ဘာကိုသဘောကျလဲ၊ အနာဂတ်မှာ ဘာလုပ်ချင်လဲ ဆိုတာ နားထောင်ကြည့်ပါ။')}</p>
    ${full?link('#stories',t('Read their stories','အတွေ့အကြုံများ ဖတ်ရန်')+icons.down,'source'):storyLink}</div>${video}</div></section>`
  const topics={
    science:t('Learning maths and science','သင်္ချာနှင့် သိပ္ပံ သင်ယူပုံ'),
    entry:t('Singapore school placements','စင်ကာပူကျောင်း ဝင်ခွင့်ရရှိမှုများ'),
    language:t('Building confidence in English','အင်္ဂလိပ်စာ တိုးတက်လာပုံ')
  }
  function highlights(group,full=false) {
    if(!group) return ''
    return `<section class="wrap section highlights">${label(storiesTitle)}<h2>${topics[group]}</h2>
      ${gallery(groups[group],t,icons.up)}
      <p class="note">${t('These are individual experiences. Results and school placements vary.','တစ်ဦးချင်းစီ၏ အတွေ့အကြုံများဖြစ်ပြီး ရလဒ်နှင့် ကျောင်းဝင်ခွင့် ကွဲပြားနိုင်ပါသည်။')}</p>
      ${full?'':link(path('student-stories'),storiesTitle+icons.arrow,'source')}</section>`
  }
  page('student-stories',t('Student stories and AEIS results','ကျောင်းသားများ၏ အတွေ့အကြုံများနှင့် AEIS ရလဒ်များ'),
    t('Watch Candellar students talk about tuition, read their experiences with English, maths and science, and see past AEIS and S-AEIS school placements.','ကျောင်းသားများ၏ သင်ယူမှုအတွေ့အကြုံ၊ အင်္ဂလိပ်စာ၊ သင်္ချာ၊ သိပ္ပံနှင့် AEIS၊ S-AEIS ကျောင်းဝင်ခွင့်ရလဒ်များကို ကြည့်ရှုပါ။'),
    interview(true)+'<div id="stories">'+Object.keys(groups).map(key=>highlights(key,true)).join('')+'</div>'+enquiry())

  const menuCards=programmes.map(p=>`<a class="course ${p.tone}" href="${courseLink(p)}">${badge(p)}<h3>${esc(pick(p.name))}</h3><p>${esc(pick(p.intro))}</p><span class="circle">${icons.arrow}</span></a>`).join('')
  const times=`<section class="wrap section" id="classes">${label(weekend)}
    <h2>${t('Secondary 4 science for the SEC exam','SEC စာမေးပွဲအတွက် Sec 4 သိပ္ပံသင်တန်းများ')}</h2>
    <div class="times">${classes.map(c=>`<a class="class ${c.tone}" href="${courseLink(c)}">${badge(c)}<div><h3>${c.name}</h3><p>${schedule(c)}</p><small>${c.mmTime} MMT</small></div>${icons.arrow}</a>`).join('')}</div>
    <p class="note">${t('Times shown for Singapore (SGT) and Myanmar (MMT). Check availability before enrolling.','စင်ကာပူအချိန် (SGT) နှင့် မြန်မာအချိန် (MMT) ဖြစ်သည်။ အပ်နှံမီ နေရာလွတ်ရှိမရှိ မေးမြန်းပါ။')}</p></section>`
  const faq=`<section class="faq section wrap" id="faq"><div>${label(t('Parent guide','မိဘလမ်းညွှန်'))}<h2>${t('Common questions','မေးလေ့ရှိသော မေးခွန်းများ')}</h2></div><div>
    ${question(t('Which class should we start with?','ဘယ်အတန်းက စသင့်ပါသလဲ။'),t('Tell us your child’s current year and what feels difficult. We can arrange a placement check for English or maths and discuss the result with you before you choose.','လက်ရှိအတန်းနှင့် အခက်အခဲကို ပြောပြပါ။ အင်္ဂလိပ်စာ သို့မဟုတ် သင်္ချာအဆင့်ကို စစ်ဆေးပြီး ရလဒ်ကို အတူဆွေးနွေးနိုင်ပါသည်။'))}
    ${question(t('Can we join from Myanmar?','မြန်မာနိုင်ငံကနေ တက်လို့ရပါသလား။'),t('Yes. Ask about online lessons and tell us your preferred times in Myanmar time. Parents can speak to our team in Burmese or English.','ရပါတယ်။ အွန်လိုင်းသင်တန်းအတွက် အဆင်ပြေမည့် မြန်မာအချိန်ကို ပြောပေးပါ။ မိဘများ မြန်မာလို ဆက်သွယ်နိုင်ပါတယ်။'))}
    ${question(t('How much do lessons cost?','သင်တန်းကြေး ဘယ်လောက်လဲ။'),t('Fees depend on the level, subject and group size. Ask for a quote with the number and length of lessons, currency and any separate exam fees before you enrol.','အတန်း၊ ဘာသာရပ်နှင့် လူဦးရေအလိုက် ကွာခြားပါသည်။ သင်တန်းချိန်၊ အကြိမ်ရေ၊ ငွေကြေးအမျိုးအစားနှင့် စာမေးပွဲကြေးကို အပ်နှံမီ မေးမြန်းပါ။'))}
    ${question(t('Can Candellar guarantee admission?','ကျောင်းဝင်ခွင့် အာမခံပါသလား။'),t('No. Candellar provides independent tuition and guidance. School places are decided by the relevant school or authority.','အာမခံမပေးပါ။ Candellar က သင်ကြားရေးနှင့် လမ်းညွှန်မှုကို ပံ့ပိုးပါသည်။ ကျောင်းဝင်ခွင့်ကို သက်ဆိုင်ရာကျောင်း သို့မဟုတ် အဖွဲ့အစည်းက ဆုံးဖြတ်ပါသည်။'))}
  </div></section>`
  const finder=`<form id="finder" hidden>
    <label>${t('My child needs help with','ကလေးအတွက် လိုအပ်သည်မှာ')}
      <select id="goal">${programmes.map(p=>`<option value="${courseLink(p)}">${esc(pick(p.name))}</option>`).join('')}</select>
    </label>
    <label>${t('Current level','လက်ရှိအတန်း')}<select id="year"><option value="primary">${t('Primary','မူလတန်း')}</option><option value="secondary">${t('Secondary','အလယ်တန်းနှင့် အထက်တန်း')}</option><option value="unsure">${t('Not sure yet','မသေချာသေးပါ')}</option></select></label>
    <button class="btn">${t('Show my options','သင်တန်းရှာရန်')} ${icons.arrow}</button>
    <div id="result" aria-live="polite"></div></form>`
  const hero=`<section class="hero wrap"><div class="intro">
    <p class="eyebrow"><span></span>${t('Singapore & Myanmar','စင်ကာပူ နှင့် မြန်မာ')}</p>
    <h1>${t('Singapore<br>education,<br><em>closer to home.</em>','စင်ကာပူပညာရေးကို <em>အိမ်ကနေ သင်ယူပါ။</em>')}</h1>
    <p>${t('From your child’s first maths lesson to Singapore school entry, our teachers guide you in English and Burmese.','သင်္ချာအခြေခံကနေ စင်ကာပူကျောင်းဝင်ခွင့်အထိ မြန်မာ၊ အင်္ဂလိပ် နှစ်ဘာသာဖြင့် ကူညီလမ်းညွှန်ပေးပါသည်။')}</p>
    <div class="actions">${cta('#programmes',t('Find a class','အတန်းရှာရန်'))}${link('#contact',icons.chat+t('Ask a question','မေးမြန်းရန်'),'quiet')}</div>
    </div>${artwork}</section>`
  const catalogue=`<section id="programmes" class="tint section"><div class="wrap">
    <div class="row"><div>${label(all)}<h2>${t('What would you like to learn?','ဘာသင်ယူချင်ပါသလဲ။')}</h2></div>
    <button class="quiet" id="toggle" aria-expanded="false" aria-controls="finder" hidden>${t('Help me choose','ရွေးချယ်ရန် အကူအညီယူမယ်')} ${icons.down}</button></div>
    ${finder}<div class="cards">${menuCards}</div></div></section>`
  page('',t('Singapore tuition, AEIS & English for Myanmar families','စင်ကာပူကျူရှင်၊ AEIS နှင့် အင်္ဂလိပ်စာ သင်တန်းများ'),
    t('Find online classes in Singapore and Myanmar for AEIS, S-AEIS, Singapore Math, Cambridge English and secondary science. Speak to Candellar in Burmese or English.','AEIS၊ S-AEIS၊ စင်ကာပူသင်္ချာ၊ အင်္ဂလိပ်စာနှင့် သိပ္ပံ အွန်လိုင်းသင်တန်းများကို ရှာဖွေပါ။ မြန်မာလို ဆက်သွယ်နိုင်ပါသည်။'),
    hero+catalogue+times+interview()+faq+enquiry())

  function detail(item,title,desc,body,extra='') {
    const back=link(home+'#programmes','← '+all,'back')
    const top=`<section class="detail ${item.tone}"><div class="wrap">${back}<div class="split"><div>
      ${badge(item)}<h1>${esc(title)}</h1><p>${esc(desc)}</p>
      ${cta('#contact',item.code?t('Ask about ','မေးမြန်းရန် · ')+item.code:t('Check availability','အတန်းချိန် မေးရန်'))}</div>
      <div class="paper">${body}</div></div></div></section>`
    const demo=`<section class="wrap section faq"><div>${label(t('A closer look','အသေးစိတ်'))}
      <h2>${item.code||['math','ai'].includes(item.id)?t('Try this question','ဖြေကြည့်ရအောင်'):t('Parents often ask','မိဘများ မေးလေ့ရှိသည်များ')}</h2></div><div>${question(pick(item.question),pick(item.answer))}
      ${item.links?.map(([name,url])=>link(url,name+icons.up,'source')).join('')||''}</div></section>`
    const group={aeis:'entry',guidance:'entry',english:'language',tuition:'science',chem:'science',bio:'science'}[item.id]
    page(item.slug,title,desc,top+demo+extra+highlights(group)+enquiry(item),{course:true})
  }

  for(const item of programmes) {
    const list=`<h2>${t('What to expect','သင်ကြားမည့်အကြောင်းအရာ')}</h2><ol>${item.steps.map(s=>`<li>${esc(pick(s))}</li>`).join('')}</ol>`
    detail(item,pick(item.title),pick(item.intro),list,item.id==='tuition'?times:'')
  }
  for(const item of classes) {
    const classInfo=`<h2>${t('Weekly group lesson','အပတ်စဉ် အုပ်စုငယ်အတန်း')}</h2>
      <h3>${pick(item.day)}</h3><p>${item.time} SGT<br>${item.mmTime} MMT</p>
      <p>${t('Tell us your subject level, whether you take pure or combined science, and the chapter you’re studying. We’ll check that the group fits your syllabus and pace.','ဘာသာရပ်အဆင့်၊ Pure Science သို့မဟုတ် Combined Science နှင့် လက်ရှိသင်ခန်းစာကို ပြောပြပါ။ အတန်းမအပ်မီ သင်နှုန်းနှင့် နေရာလွတ်ကို အတည်ပြုပေးပါမည်။')}</p>
      ${link(path('singapore-tuition'),t('All Singapore tuition','စင်ကာပူကျူရှင်များ')+icons.arrow,'source')}`
    detail(item,item.name+t(' tuition in Singapore',' စင်ကာပူကျူရှင်'),schedule(item)+'. '+t('Prepare for the Singapore-Cambridge SEC exam with Teacher Ko Ko. Explain each step, then try a new question on your own.','Singapore-Cambridge SEC အတွက် ဆရာကိုကိုနှင့် နမူနာမေးခွန်းကို ဆွေးနွေးပြီး မေးခွန်းအသစ်ကို ကိုယ်တိုင်ဖြေကြည့်ပါ။'),classInfo)
  }
  const about=t('How we teach','သင်ကြားပုံ')
  const aboutDesc=t('Candellar brings Singapore and Myanmar educators together to teach in small groups and one-to-one. Parents can ask questions in Burmese or English.','စင်ကာပူနှင့် မြန်မာမှ ဆရာ၊ ဆရာမများက အုပ်စုငယ်နှင့် တစ်ဦးချင်း သင်ကြားပေးပါသည်။ မိဘများ မြန်မာလို၊ အင်္ဂလိပ်လို ဆွေးနွေးနိုင်ပါသည်။')
  page('about',about,aboutDesc,`<section class="hero wrap"><div>${label('Candellar Education')}<h1>${about}</h1><p>${aboutDesc}</p>
    <p>${t('Our founder, Htet Myat Ko Ko, teaches secondary science. Our tutors draw on backgrounds in engineering, computing and education. Freelance maths and English teachers give a teaching demonstration before joining a class.','တည်ထောင်သူ ဆရာကိုကိုက အလယ်တန်းနှင့် အထက်တန်း သိပ္ပံဘာသာရပ်များကို သင်ကြားပါသည်။ အင်ဂျင်နီယာ၊ ကွန်ပျူတာနှင့် ပညာရေး နောက်ခံရှိသူများ ပါဝင်ပါသည်။ ပြင်ပ သင်္ချာနှင့် အင်္ဂလိပ်စာဆရာများကို လက်တွေ့သင်ပြစေပြီး ရွေးချယ်ပါသည်။')}</p>
    ${cta(home+'#programmes',all)}</div>${artwork}</section>
    <section class="tint section"><div class="wrap prose"><h2>${t('Inside a lesson','သင်ခန်းစာတစ်ခုအတွင်း')}</h2><p>${t('Take a word problem. The teacher draws a model and explains one step at a time. Your child tries a similar problem, then explains the method without prompts. That last step tells the teacher what to revisit.','စာပုစ္ဆာတစ်ပုဒ်ကို ဆရာက ပုံဆွဲပြီး တစ်ဆင့်ချင်း ရှင်းပြပါသည်။ ကလေးက အလားတူပုစ္ဆာကို ကိုယ်တိုင်တွက်ပြီး ပြန်ရှင်းပြသောအခါ လိုအပ်သည့်အပိုင်းများကို သိနိုင်ပါသည်။')}</p>
    <p>${t('Parents can ask our team about progress and the next topic. Please arrange lessons and changes through Candellar.','တိုးတက်မှု၊ နောက်သင်ခန်းစာနှင့် အချိန်ပြောင်းလဲမှုများအတွက် Candellar မှတစ်ဆင့် မေးမြန်းပေးပါ။')}</p>
    <h3>${t('For teachers and schools','ဆရာများနှင့် ကျောင်းများအတွက်')}</h3><p>${t('Interested in teaching with us or hosting a workshop? Email our team with your subject, age group and location.','သင်ကြားရန် သို့မဟုတ် အလုပ်ရုံဆွေးနွေးပွဲ ပြုလုပ်ရန် စိတ်ဝင်စားပါက ဘာသာရပ်၊ အသက်အုပ်စုနှင့် နေရာကို အီးမေးလ်ပို့ပေးပါ။')}</p>
    ${link('mailto:'+contact.email,contact.email,'source')}</div></section>`+interview()+enquiry())
  if (!my) {
    for(const [slug,title,description] of [
      ['privacy','Privacy Policy','How Candellar Education collects and uses personal information.'],
      ['data-deletion','Data deletion instructions','How to request deletion of your data from Candellar Education.']
    ]) page(slug,title,description,`<article class="section wrap prose">${read('legal/'+slug+'.html')}</article>`,{related:false})
    page('404','Page not found','Find a Candellar class.',`<div class="wrap section"><h1>Page not found</h1>${cta('/#programmes','See all programmes')}</div>`,{noindex:true,related:false})
  }
}

renderLanguage('en')
renderLanguage('my')
writeFileSync('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url=>`  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>\n`)
writeFileSync('dist/robots.txt',`User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`)
console.log('Built',urls.length,'indexable pages')
