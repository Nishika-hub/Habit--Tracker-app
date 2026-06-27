import { addWeeks, endOfWeek, isToday, startOfWeek, subWeeks ,format} from "date-fns"
import Button from "./Button"

const Header=({habits,currentWeek,setCurrentWeek})=>{

    const weekStart=startOfWeek(currentWeek,{weekStartsOn:1})//jo bhi date current week me h us week ka pehla din nikaalo 
    const weekEnd=endOfWeek(currentWeek,{weekStartsOn:1})

    const handlePrev=()=>{
        setCurrentWeek((prev)=>subWeeks(prev,1));
    }
    const handleNext=()=>{
        setCurrentWeek((prev)=>addWeeks(prev,1))
    }

    const doneToday=habits.filter((habit)=>habit.completion.some((date)=>isToday(date))
).length;
    return(
        <header className="flex items-center justify-between">
            <div className="flex flex-col gap-1 ">
                <h1 className="text-3xl font-bold">Habit Tracker</h1>
                <span className="text-zinc-400 text-sm">{doneToday} / {habits.length} done today</span>
            </div>
            <div className="flex flex-col gap-1  items-end">
                <span className="text-zinc-400 text-sm">  {format(weekStart, "MMM d")} - {format(weekEnd, "MMM d")}
</span>
                <div className="flex  gap-3">
                    <Button onClick={handlePrev}>Prev</Button>
                    <Button onClick={handleNext}>Next</Button>
                </div>
            </div>
        </header>
        
    )
}
export default Header