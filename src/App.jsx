import { useState ,useEffect} from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css'

import Header from './Components/Header'
import Form from './Components/Form'
import Habitlist from './Components/HabitList'

function App() {
  const toggleHabit=(id,date)=>{
    setHabit((prev)=>prev.map((habit)=>{
      if(habit.id!==id)return habit
      const alreadyDone=habit.completion.some((d)=>new Date(d).getTime() ===date.getTime())
      const completion=alreadyDone?
      habit.completion.filter((d)=>new Date(d).getTime()!==date.getTime()):[...habit.completion,date]
      return{
        ...habit,completion
      }

  }))
  }


 
     const [habits, setHabit] = useState(() => {
    const saved = localStorage.getItem("habits");
    return saved ? JSON.parse(saved) : [];
  });
   useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habits));
  }, [habits]);

     const[currentWeek ,setCurrentWeek]=useState(new Date())

  return (
    <>
    <div className='max-w-2xl mx-auto p-4 flex-col gap-4'>
     <Header habits={habits} currentWeek={currentWeek} setCurrentWeek={setCurrentWeek}/>
     <Form habits={habits} setHabit={setHabit} />
    <Habitlist habits={habits} setHabit={setHabit} toggleHabit={toggleHabit} currentWeek={currentWeek}/>
     </div>
    </>
  )
}

export default App
