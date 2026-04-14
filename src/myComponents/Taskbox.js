import React,{useEffect, useState} from 'react'
import Addtask from './Addtask';


const Taskbox = () => {
  let localTasks;
  if(localStorage.getItem("task")===null){
    localTasks=[]
  }else{
   localTasks=JSON.parse(localStorage.getItem("task"))
  }
  
 const  [Tasks,setTasks]=useState(localTasks)
 useEffect(()=>{
   localStorage.setItem("task",JSON.stringify(Tasks))
},[Tasks])

  // delete func temp 
  let onDelete=(titleHolder)=>{
  console.log(titleHolder)

  setTasks(Tasks.filter((e)=>{
        return e !== titleHolder
  }))
 

}
// add task
const taskadd=(title,info)=>{
  let sno;
  if(Tasks.length===0){
    sno=1;
  }else{
    sno=Tasks[Tasks.length-1].sno+1
  }
     const newtask={
      sno:sno,
      title:title,
      info:info
     }
     setTasks([...Tasks,newtask])
     console.log(newtask)
     
  }
  if(Tasks.length<=0){
    
    return( <>
    <Addtask taskadd={taskadd}/> <hr/>
    <h4 className='m-5' >THERE IS NO TASK REMAIN</h4>
   
    </>)
  }else{
  return (
  <div>
    <Addtask taskadd={taskadd}/>
    <hr/>
    <div className='container d-flex gap-5 m-5 flex-wrap'>
       {Tasks.map((titleHolder)=>{
        return (
            <div className='bg-light' key={titleHolder.sno}> {/*key should be added to every iteration*/ }
            <h4>{titleHolder.title}</h4>
            <p>{titleHolder.info}</p>
            <button className="btn btn-success" onClick={()=>onDelete(titleHolder)}>Delete</button>
            </div>
            
            
        )
       })}
    </div>
    </div>
  )
}}

export default Taskbox
