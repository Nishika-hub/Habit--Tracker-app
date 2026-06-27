import { twMerge } from "tailwind-merge";



const Button = ({children,variant="primary",className,...props}) => {
let styles="";

if(variant==="primary"){
  styles="bg-violet-600 hover:bg-violet-500"

}
else if (variant==="secondary"){
  styles = "bg-zinc-700 hover:bg-zinc-600 text-zinc-400"
}
else if(variant==="danger"){
  styles="hover:bg-red-800 text-red-800 hover:text-red-200"
}

  return (
    <button {...props} className={ twMerge(styles ,"transition-colors rounded px-2 py-1 disabled:opacity-30 disabled:cursor-not-allowed",className)}>
      {children}
    </button>
  )
}
export default Button