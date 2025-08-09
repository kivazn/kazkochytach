
import React, { useEffect, useMemo, useState } from 'react'
import Library from './components/Library.jsx'
import Practice from './components/Practice.jsx'
import Settings from './components/Settings.jsx'
import Rewards from './components/Rewards.jsx'
import { getStore, saveStore } from './lib/storage.js'
import { applyTheme } from './lib/themes.js'
import stories from './data/stories.json'

export default function App(){
  const [store,setStore]=useState(getStore())
  const [screen,setScreen]=useState('home')
  const [activeStory,setActiveStory]=useState(null)
  useEffect(()=>{ saveStore(store); applyTheme(store.settings.theme) },[store])
  const profile=store.profiles.find(p=>p.id===store.activeProfile)||store.profiles[0]
  const totalLines=useMemo(()=>stories.reduce((s,st)=>s+st.lines.length,0),[])
  const doneLines=useMemo(()=>Object.values(store.progress?.[profile.id]||{}).reduce((s,a)=>s+(a.correct||0),0),[store,profile])
  const pct=Math.round(doneLines/Math.max(1,totalLines)*100)
  return (<>
    <header><div className="container">
      <h1>🧚‍♀️ Казкочитач — щоденне тренування читання</h1>
      <div className="toolbar">
        <span className="pill">👤 {profile.name}</span>
        <span className="pill">🎯 {doneLines}/{totalLines} ({pct}%)</span>
        <button onClick={()=>setScreen('settings')}>⚙ Налаштування</button>
        <button onClick={()=>setScreen('home')}>🏠 Бібліотека</button>
      </div>
    </div></header>
    <main className="container">
      {screen==='home' && <Library stories={stories} progress={store.progress?.[profile.id]||{}} onOpen={(st)=>{setActiveStory(st);setScreen('practice')}}/>}
      {screen==='practice' && activeStory && (
        <Practice
          story={activeStory}
          profile={profile}
          progress={store.progress?.[profile.id]?.[activeStory.id]||{correct:0,attempts:0,badges:[]}}
          dailyGoal={profile.dailyGoal}
          onExit={()=>{setActiveStory(null);setScreen('home')}}
          onUpdate={(st)=>setStore(s=>{const p={...(s.progress||{})};p[profile.id]={...(p[profile.id]||{}),[activeStory.id]:st};return {...s,progress:p}})}
        />
      )}
      {screen==='settings' && <Settings store={store} onChange={setStore}/>}
    </main>
    <Rewards store={store} profile={profile}/>
  </>)
}
