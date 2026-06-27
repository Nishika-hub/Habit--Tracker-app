import Button from "./Button"
import {endOfWeek, startOfWeek,eachDayOfInterval,format,isFuture, isSameDay, subDays} from 'date-fns';

const HabitList=({habits,setHabit,toggleHabit,currentWeek})=>{

if(habits.length===0){
    return <p className="text-center text-zinc-500 py-12">No habits yet.Add one above to get started!</p>
}
return(
    <div className="flex flex-col gap-3">
        {habits.map(habit=>(
<HabitItem key={habit.id} habit={habit} setHabit={setHabit} toggleHabit={toggleHabit} currentWeek={currentWeek}/>
        ))}

    </div>
)
}
export default HabitList


const HabitItem=({habit,setHabit,toggleHabit,currentWeek})=>{
    const visibleDates=eachDayOfInterval({ start: startOfWeek(currentWeek,{weekStartsOn:1}),
        end:endOfWeek(currentWeek,{weekStartsOn:1}),

    })
    const streak=getStreak(habit.completion)
  return(
    <div className="rounded-xl bg-zinc-800 p-4 flex flex-col gap-3">
<div className="flex items-center justify-between">
    <div className="flex gap-3 items-center"><span className="font-medium">{habit.name}</span>
    {streak!==0?<span className="text-sm text-amber-400">🔥{streak}</span>:<></>}
    
    </div>
    <Button  onClick={()=>setHabit((prev)=>prev.filter((item)=>item.id!==habit.id))}variant="danger" className="text-sm">Delete</Button>
</div>
   <div className="flex gap-2">
  {visibleDates.map(date=>(
    <Button  className="flex flex-1 flex-col items-center gap-0.5 rounded-lg text-xs "key={date.toISOString()} disabled={isFuture(date)} onClick={()=>toggleHabit(habit.id,date)}
        variant={habit.completion.some(d=>isSameDay(date,d))?"primary":"secondary"}
    >
 <span className="font-medium">{format(date,'EEE')}</span>
 <span>{format(date,'d')}</span>
    </Button>
 
  ))}

   </div>

    </div>
  )
}


function getStreak(completions){
    let streak=0;
     let date=new Date()
     while(completions.some(c=>isSameDay(c,date))){
        streak++;
        date=subDays(date,1)//recent date se ik peeche jaake check kro while loop me dubara 
     }
     return streak;
}