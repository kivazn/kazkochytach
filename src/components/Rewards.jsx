
import React,{useEffect,useMemo,useState} from 'react'
function starsFor(store, pid){ return Object.values(store.progress?.[pid]||{}).reduce((s,a)=>s+(a.correct||0),0) }
export default function Rewards({store,profile}){
  const stars=useMemo(()=>starsFor(store,profile.id),[store,profile])
  const [streak,setStreak]=useState(Number(localStorage.getItem('streak:'+profile.id)||'0'))
  useEffect(()=>{
    const lastK='lastPractice:'+profile.id, stK='streak:'+profile.id
    const today=new Date().toDateString(), last=localStorage.getItem(lastK)
    if(last!==today){ const prev=Number(localStorage.getItem(stK)||'0'); const y=new Date(); y.setDate(y.getDate()-1)
      const next=(last===y.toDateString())? prev+1 : 1; localStorage.setItem(stK,String(next)); localStorage.setItem(lastK,today); setStreak(next) }
  },[store,profile])
  return (<div className="container"><div className="card">
    <h3>Нагороди для {profile.name}</h3>
    <p className="pill">⭐ Зірочок: {stars}</p>
    <p className="pill">🔥 Серія днів: {streak}</p>
    <div>{stars>=10&&<span className="badge">🦊 «Хоробрий Лис»</span>}{stars>=25&&<span className="badge">🐻 «Мудрий Ведмідь»</span>}{stars>=50&&<span className="badge">🦉 «Сова-розумниця»</span>}</div>
  </div></div>)
}
