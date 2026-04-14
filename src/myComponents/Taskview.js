import React from 'react'

const Taskview = () => {
    const viewvar=JSON.parse(sessionStorage.getItem("task")|| "[]")
  return (
    <div>
       <div className='container d-flex gap-5 m-5 flex-wrap'>
       {viewvar.map((titleHolder)=>{
        return (
            <div className='bg-light' key={titleHolder.sno}> {/*key should be added to every iteration*/ }
            <h4>{titleHolder.title}</h4>
            <p>{titleHolder.info}</p>
            </div>
            
            
        )
       })}
    </div>
    </div>
  )
}

export default Taskview
