
import React, { useEffect, useRef, useState } from 'react'
import { levenshtein, normalizeUkrainian, speak } from '../lib/speech.js'
import { confettiBurst } from '../confetti.js'

export default function Practice({story,profile,progress,onExit,onUpdate,dailyGoal}){
  const [index,setIndex]=useState(progress.correct||0)
  const [listening,setListening]=useState(false)
  const [result,setResult]=useState(null)
  const line=story.lines[index]||null
  const isDone=index>=story.lines.length

  const startListening=()=>{
    const SR=window.SpeechRecognition||window.webkitSpeechRecognition
    if(!SR){ alert('Ваш браузер не підтримує розпізнавання мовлення. Спробуйте Chrome.'); return }
    const rec=new SR(); rec.lang='uk-UA'; rec.interimResults=false; rec.maxAlternatives=1
    rec.onresult=e=>{
      const text=e.results[0][0].transcript
      const expected=line
      const score=1-(levenshtein(normalizeUkrainian(text), normalizeUkrainian(expected))/Math.max(1,expected.length))
      const attempts=(progress.attempts||0)+1
      let correct=progress.correct||0; let badges=progress.badges||[]
      if(score>=0.8){ correct=Math.max(correct,index+1); speak('Молодець, '+profile.name+'!'); confettiBurst() } else { speak('Спробуй ще раз') }
      const st={attempts,correct,badges}; onUpdate(st); if(score>=0.8){ setTimeout(()=>setIndex(i=>i+1),600) }
      setResult({text,score:Math.round(score*100)}); setListening(false)
    }
    rec.onerror=()=>setListening(false); rec.onend=()=>setListening(false)
    rec.start(); setListening(true); setResult(null)
  }

  const giveHint=()=> speak(line)
  const percent=Math.round(((progress.correct||0)/story.lines.length)*100)

  useEffect(()=>{ // badges
    const set=new Set(progress.badges||[])
    if(percent>=25)set.add('1/4 казки'); if(percent>=50)set.add('Половина!'); if(percent>=100)set.add('Фініш!')
    const ns={...progress,badges:Array.from(set)}; if(ns.badges.length!==(progress.badges||[]).length){ onUpdate(ns) }
  },[percent])

  useEffect(()=>{ // daily goal
    const today=new Date().toDateString()
    if(progress.correct>=(dailyGoal||0)){ localStorage.setItem('goal:'+profile.id+':'+today,'done') }
  },[progress.correct,dailyGoal])

  return (<div className="card">
    <button onClick={onExit}>← Назад</button>
    <h2>{story.title}</h2>
    {!isDone && <p><em>Рядок {index+1} із {story.lines.length}</em></p>}
    <div style={{fontSize:'1.3rem',padding:'16px',border:'2px dashed #6a4c93',borderRadius:'12px',background:'white'}}>
      {isDone ? 'Казку завершено! Обери іншу.' : line}
    </div>
    <p>
      {!isDone && <button onClick={startListening} disabled={listening}>{listening?'🎤 Слухаю...':'🎤 Прочитати уголос'}</button>}
      {!isDone && <button onClick={giveHint} style={{marginLeft:8}}>🔊 Прослухати</button>}
    </p>
    {result && <p className="pill">{result.score>=80?'⭐ Правильно!':'🧐 Майже'} — Бал: {result.score}% — «{result.text}»</p>}
    <div className="progress"><div style={{width:percent+'%'}}/></div>
    {dailyGoal ? <p><small className="muted">Щоденна ціль: {dailyGoal} рядків</small></p> : null}
  </div>)
}
