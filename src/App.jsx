import React, {useState, useEffect} from 'react';
import Login from './pages/Login';
import Quiz from './pages/Quiz';
import Result from './pages/Result';

export default function App(){
  const [page, setPage] = useState('login');
  const [user, setUser] = useState({name:'', id:''});
  useEffect(()=>{
    const savedName = localStorage.getItem('kii_name');
    const savedId = localStorage.getItem('kii_id');
    if(savedName && savedId){
      setUser({name:savedName, id:savedId});
      setPage('quiz');
    }
  },[]);
  return (
    <div>
      {page === 'login' && <Login onStart={(u)=>{ setUser(u); setPage('quiz'); }} />}
      {page === 'quiz' && <Quiz user={user} onFinish={(res)=>{ setPage('result'); }} />}
      {page === 'result' && <Result user={user} onRestart={()=>{ setPage('quiz'); }} onLogout={()=>{ setPage('login'); localStorage.removeItem('kii_name'); localStorage.removeItem('kii_id'); }} />}
    </div>
  );
}