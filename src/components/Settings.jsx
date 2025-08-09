
import React,{useState} from 'react'
import { themes } from '../lib/themes.js'
export default function Settings({store,onChange}){
  const [local,setLocal]=useState(store)
  const upd=(id,patch)=>setLocal(s=>({...s,profiles:s.profiles.map(p=>p.id===id?{...p,...patch}:p)}))
  const add=()=>setLocal(s=>({...s,profiles:[...s.profiles,{id:String(Date.now()),name:'Новий читач',avatar:'',dailyGoal:5}]}))
  const save=()=>onChange(local)
  return (<div className="card">
    <h2>Налаштування</h2>
    <div className="grid-2">
      <div>
        <h3>Профілі</h3>
        {local.profiles.map(p=>(<div key={p.id} className="card" style={{marginBottom:8}}>
          <div className="toolbar">
            <img className="avatar" src={p.avatar||'/avatars/realistic-1.jpg'} alt=""/>
            <input type="text" value={p.name} onChange={e=>upd(p.id,{name:e.target.value})}/>
            <input type="number" min="1" max="50" value={p.dailyGoal} onChange={e=>upd(p.id,{dailyGoal:Number(e.target.value)})}/>
            <select value={p.avatar||''} onChange={e=>upd(p.id,{avatar:e.target.value})}>
              <option value="">Автоматично</option>
              <option value="/avatars/realistic-1.jpg">Аватар 1</option>
              <option value="/avatars/realistic-2.jpg">Аватар 2</option>
              <option value="/avatars/realistic-3.jpg">Аватар 3</option>
            </select>
          </div>
          <small className="muted">Імʼя • Щоденна ціль (рядків/день) • Аватар</small>
        </div>))}
        <button onClick={add}>➕ Додати профіль</button>
      </div>
      <div>
        <h3>Тема</h3>
        <select value={local.settings.theme} onChange={e=>setLocal(s=>({...s,settings:{...s.settings,theme:e.target.value}}))}>
          {themes.map(t=><option key={t} value={t}>{t}</option>)}
        </select>
        <p><small className="muted">Тема змінює кольори й атмосферу.</small></p>
        <h3>Активний профіль</h3>
        <select value={local.activeProfile} onChange={e=>setLocal(s=>({...s,activeProfile:e.target.value}))}>
          {local.profiles.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
      </div>
    </div>
    <p><button onClick={save}>💾 Зберегти</button></p>
  </div>)
}
