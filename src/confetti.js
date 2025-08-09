
export function confettiBurst(){
  const el=document.createElement('div'); el.className='confetti'
  el.innerHTML='🎉✨🎊⭐🎈'
  el.style.fontSize='42px'; el.style.textAlign='center'; el.style.marginTop='20vh'
  document.body.appendChild(el); setTimeout(()=>el.remove(), 1800)
}
