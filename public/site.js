const el = id => document.getElementById(id)
const mm = document.documentElement.lang === 'my'
const say = (en,my) => mm ? my : en

const menu = el('menu')
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open))
  el('nav').classList.toggle('open',open)
}
menu.hidden = false
document.documentElement.classList.add('js')
menu.onclick = () => setMenu(menu.getAttribute('aria-expanded') !== 'true')
document.addEventListener('click', e => {
  if(!menu.contains(e.target)) setMenu(false)
})
document.addEventListener('keydown', e => {
  if(e.key==='Escape' && menu.getAttribute('aria-expanded')==='true') {
    setMenu(false)
    menu.focus()
  }
})

const finder = el('finder')
if(finder) {
  const toggle=el('toggle')
  const result=el('result')
  toggle.hidden=false
  toggle.onclick=()=>{
    finder.hidden=!finder.hidden
    toggle.setAttribute('aria-expanded',String(!finder.hidden))
    if(!finder.hidden) el('goal').focus()
  }
  finder.onchange=()=>result.replaceChildren()
  finder.onsubmit=e=>{
    e.preventDefault()
    let url=el('goal').value
    let name=el('goal').selectedOptions[0].text
    const level=el('year').value
    let tip=say('Discuss a level check with our team.','အဆင့်စစ်ဆေးရန် ဆွေးနွေးပါ။')
    if(level==='unsure') {
      url='#contact'
      name=say('Ask for guidance','လမ်းညွှန်မှု တောင်းရန်')
    } else if(url.endsWith('/singapore-math') && level==='secondary') {
      url=say('','/my')+'/singapore-tuition'
      name=say('Secondary maths tuition','အလယ်တန်း သင်္ချာကျူရှင်')
      tip=say('Ask for help with a specific school chapter.','လက်ရှိကျောင်းသင်ခန်းစာကို ပြောပြပါ။')
    } else if(url.endsWith('/aeis-s-aeis')) {
      tip=level==='primary'?say('Start with the Cambridge English requirement and maths level.','Cambridge English လိုအပ်ချက်နှင့် သင်္ချာအဆင့်ကို အရင်စစ်ပါ။'):say('Plan for both English and Mathematics.','အင်္ဂလိပ်စာနှင့် သင်္ချာနှစ်မျိုးလုံး ပြင်ဆင်ပါ။')
    } else if(url.endsWith('/singapore-tuition')) {
      tip=level==='primary'?say('Ask about P5–6 maths and science.','P5–6 သင်္ချာနှင့် သိပ္ပံအကြောင်း မေးပါ။'):say('Share your subject level and chapter.','ဘာသာရပ်အဆင့်နှင့် သင်ခန်းစာကို ပြောပြပါ။')
    } else if(url.endsWith('/ai-academy')||url.endsWith('/school-admissions')) {
      tip=say('Confirm age suitability and the next intake.','အသက်အရွယ်နှင့် အတန်းစမည့်ရက်ကို စစ်ဆေးပါ။')
    }
    const a=document.createElement('a')
    a.href=url
    a.textContent=name+' →'
    result.replaceChildren(tip+' ',a)
    result.scrollIntoView({block:'nearest'})
  }
}

const copy=document.querySelector('.copy')
if(copy) {
  copy.hidden=false
  copy.onclick=async()=>{
    const draft=document.querySelector('.draft')
    try {
      await navigator.clipboard.writeText(draft.textContent)
      copy.nextElementSibling.textContent=say('Copied. Paste into Messenger.','ကူးပြီးပါပြီ။ Messenger မှာ ထည့်ပါ။')
    } catch {
      window.getSelection()?.selectAllChildren(draft)
      copy.nextElementSibling.textContent=say('Select the message and copy it manually.','စာသားကို ရွေးပြီး ကူးပါ။')
    }
  }
}

const stories=document.querySelectorAll('.story')
if(stories.length && typeof HTMLDialogElement!=='undefined' && HTMLDialogElement.prototype.showModal) {
  const viewer=document.createElement('dialog')
  viewer.className='viewer'
  viewer.setAttribute('aria-label',say('Student story','ကျောင်းသားအတွေ့အကြုံ'))
  const closeButton=document.createElement('button')
  closeButton.textContent=say('Close ×','ပိတ်ရန် ×')
  const photo=new Image()
  viewer.append(closeButton,photo)
  document.body.append(viewer)
  closeButton.onclick=()=>viewer.close()
  viewer.onclick=e=>{if(e.target===viewer) viewer.close()}
  for(const card of stories) {
    card.setAttribute('aria-haspopup','dialog')
    card.onclick=e=>{
      if(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      e.preventDefault()
      photo.src=card.href
      photo.alt=card.querySelector('span').textContent
      viewer.showModal()
    }
  }
}
