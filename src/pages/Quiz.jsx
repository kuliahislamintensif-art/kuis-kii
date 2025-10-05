import React, {useState, useEffect} from 'react';
import { questions } from '../data/questions';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCheckCircle, FiXCircle } from 'react-icons/fi';

export default function Quiz({user, onFinish}){
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  useEffect(()=>{ /* ensure user in localStorage */ },[]);

  const handleSelect = (idx)=>{
    if(selected!==null) return;
    setSelected(idx);
    const correct = questions[current].correctIndex === idx;
    if(correct) setScore(s=>s+1);
    setShowFeedback(true);
    // play small sound on feedback could be added
    setTimeout(()=>{
      setShowFeedback(false);
      setSelected(null);
      if(current+1 < questions.length) setCurrent(c=>c+1);
      else {
        // save result to localStorage history
        const name = localStorage.getItem('kii_name')||'';
        const id = localStorage.getItem('kii_id')||'';
        const key = `kii_history_${id||name}`;
        let hist = JSON.parse(localStorage.getItem(key) || '[]');
        hist.push(score + (correct?1:0));
        localStorage.setItem(key, JSON.stringify(hist));
        // also store summary values
        const metaKey = `kii_meta_${id||name}`;
        const meta = JSON.parse(localStorage.getItem(metaKey) || '{}');
        meta.count = (meta.count||0) + 1;
        const vals = hist;
        meta.max = Math.max(...vals);
        meta.min = Math.min(...vals);
        localStorage.setItem(metaKey, JSON.stringify(meta));
        localStorage.setItem('kii_last_score', String(score + (correct?1:0)));
        onFinish();
      }
    }, 900);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-3xl">
        <motion.div initial={{opacity:0}} animate={{opacity:1}} className="bg-white p-6 rounded-2xl shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-sm text-gray-500">Peserta</div>
              <div className="font-semibold">{user.name} — {user.id}</div>
            </div>
            <div className="text-sm text-gray-500">Soal {current+1} / {questions.length}</div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={questions[current].id} initial={{x:30,opacity:0}} animate={{x:0,opacity:1}} exit={{x:-30,opacity:0}} transition={{duration:0.45}}>
              <h2 className="text-lg md:text-2xl font-semibold mb-6">{questions[current].question}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {questions[current].options.map((opt, idx)=> {
                  const isAnswer = questions[current].correctIndex === idx;
                  const isSelected = selected === idx;
                  return (
                    <button key={idx} onClick={()=>handleSelect(idx)} className={`relative text-left rounded-xl p-4 border hover:shadow-md transition-all shadow-sm flex items-center justify-between ${isSelected?'ring-2 ring-offset-2':''}`}>
                      <div>
                        <div className="text-sm font-medium">{String.fromCharCode(65+idx)}.</div>
                        <div className="mt-1 text-gray-700">{opt}</div>
                      </div>
                      <div className="ml-4">
                        <AnimatePresence>
                          {showFeedback && isAnswer && (
                            <motion.div initial={{scale:0.6,opacity:0}} animate={{scale:1,opacity:1}} exit={{scale:0.6,opacity:0}} transition={{type:'spring',stiffness:400,damping:12}}>
                              <FiCheckCircle size={28} className="text-green-600" />
                            </motion.div>
                          )}
                          {showFeedback && selected!==null && selected===idx && !isAnswer && (
                            <motion.div initial={{x:0}} animate={{x:[0,-6,6,-4,0]}} transition={{duration:0.6}}>
                              <FiXCircle size={28} className="text-red-500" />
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 flex items-center justify-between text-sm text-gray-600">
            <div>Skor saat ini: <span className="font-semibold">{score}</span></div>
            <div>
              <button onClick={()=>{
                localStorage.removeItem('kii_name'); localStorage.removeItem('kii_id');
                window.location.reload();
              }} className="px-3 py-1 rounded-lg border">Logout</button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}