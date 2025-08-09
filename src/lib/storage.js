
const KEY='kazko:store';
export const defaultStoreFor=()=>({activeProfile:'sofia',profiles:[
  {id:'sofia',name:'Sofia',avatar:'/avatars/realistic-1.jpg',dailyGoal:5},
  {id:'zakhar',name:'Zakhar',avatar:'/avatars/realistic-2.jpg',dailyGoal:5}
],settings:{theme:'animals'},progress:{}});
export function getStore(){ try{const s=JSON.parse(localStorage.getItem(KEY));return s||defaultStoreFor()}catch{return defaultStoreFor()} }
export function saveStore(s){ localStorage.setItem(KEY, JSON.stringify(s)) }
