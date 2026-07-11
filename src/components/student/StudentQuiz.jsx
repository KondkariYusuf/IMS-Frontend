import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Card from '../common/Card';
import Button from '../common/Button';

// Gamified Mock Data
const MOCK_QUIZZES = [
  { id: 1, title: 'React Fundamentals', questions: 10, timeLimit: '15 mins', status: 'available', icon: '⚛️' },
  { id: 2, title: 'Advanced Hooks', questions: 15, timeLimit: '20 mins', status: 'completed', score: '95%', icon: '🪝' },
  { id: 3, title: 'CSS Grid & Flexbox', questions: 8, timeLimit: '10 mins', status: 'available', icon: '🎨' },
];

export default function StudentQuiz() {
  const [activeQuiz, setActiveQuiz] = useState(null);
  const [isStarting, setIsStarting] = useState(false);

  const startQuiz = (quiz) => {
    setIsStarting(true);
    setTimeout(() => {
      setIsStarting(false);
      setActiveQuiz(quiz);
    }, 1500);
  };

  if (isStarting) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '400px' }}>
        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }} style={{ fontSize: '4rem' }}>
          ⏳
        </motion.div>
        <h2 style={{ marginTop: 'var(--space-lg)', color: 'var(--color-primary)' }}>Preparing your quiz...</h2>
      </div>
    );
  }

  if (activeQuiz) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} style={{ maxWidth: '800px', margin: '0 auto' }}>
        <Card>
          <div style={{ padding: 'var(--space-xl)', textAlign: 'center' }}>
            <span style={{ fontSize: '4rem' }}>{activeQuiz.icon}</span>
            <h2 style={{ fontSize: 'var(--text-2xl)', margin: 'var(--space-md) 0' }}>{activeQuiz.title}</h2>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--space-xl)' }}>
              This is a mock quiz environment. In the actual app, questions would appear here!
            </p>
            
            <div style={{ display: 'flex', gap: 'var(--space-md)', justifyContent: 'center' }}>
              <Button variant="secondary" onClick={() => setActiveQuiz(null)}>Exit Quiz</Button>
              <Button variant="primary" onClick={() => { alert('Submitted!'); setActiveQuiz(null); }}>Submit Answers</Button>
            </div>
          </div>
        </Card>
      </motion.div>
    );
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-xl)' }}>
      {MOCK_QUIZZES.map((quiz, i) => (
        <motion.div 
          key={quiz.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          whileHover={{ y: -5 }}
        >
          <Card className="student-block-hover" style={{ height: '100%', display: 'flex', flexDirection: 'column', borderTop: `4px solid ${quiz.status === 'completed' ? 'var(--color-success)' : 'var(--color-primary)'}` }}>
            <div style={{ padding: 'var(--space-lg)', flex: 1, display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <span style={{ fontSize: '2.5rem' }}>{quiz.icon}</span>
                {quiz.status === 'completed' && (
                  <span style={{ background: 'var(--color-success)', color: 'white', padding: '4px 8px', borderRadius: 'var(--radius-full)', fontSize: 'var(--text-xs)', fontWeight: 'bold' }}>
                    Completed: {quiz.score}
                  </span>
                )}
              </div>
              
              <h3 style={{ fontSize: 'var(--text-lg)', margin: 'var(--space-md) 0' }}>{quiz.title}</h3>
              
              <div style={{ display: 'flex', gap: 'var(--space-md)', color: 'var(--color-text-secondary)', fontSize: 'var(--text-sm)', marginBottom: 'var(--space-xl)' }}>
                <span>📝 {quiz.questions} Questions</span>
                <span>⏱️ {quiz.timeLimit}</span>
              </div>
              
              <div style={{ marginTop: 'auto' }}>
                {quiz.status === 'available' ? (
                  <Button fullWidth onClick={() => startQuiz(quiz)} style={{ background: 'var(--color-primary)', color: 'white' }}>Start Quiz</Button>
                ) : (
                  <Button fullWidth variant="secondary" disabled>Already Taken</Button>
                )}
              </div>
            </div>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
