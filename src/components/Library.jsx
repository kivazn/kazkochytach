
import React from 'react'
export default function Library({stories,progress,onOpen}){
  return (<>
    <h2>Обери казку</h2>
    <div className="cards">
      {stories.map(story=>{
        const st=progress[story.id]||{correct:0,attempts:0,badges:[]}
        const per=Math.round((st.correct/story.lines.length)*100)
        return (<div key={story.id} className="card">
          <img src={story.cover||'/illustrations/placeholder.jpg'} alt="" className="avatar" style={{width:96,height:96}}/>
          <h3>{story.title}</h3><p>{story.summary}</p>
          <div className="progress"><div style={{width:per+'%'}}/></div>
          <p><span className="pill">🎯 {st.correct}/{story.lines.length}</span></p>
          <div>{(st.badges||[]).map(b=><span key={b} className="badge">🏅 {b}</span>)}</div>
          <p><button onClick={()=>onOpen(story)}>Читати</button></p>
        </div>)
      })}
    </div>
    <div className="footer"><small className="muted">Порада: натисни мікрофон, прочитай рядок уголос і отримай зірочки ⭐</small></div>
  </>)
}
