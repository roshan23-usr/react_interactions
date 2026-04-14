import React,{useState} from 'react'

const Addtask = ({taskadd}) => {

const [title,settitle]=useState("");
const [info,setinfo]=useState("")

const submit=(e)=>{
    e.preventDefault();

    if(!title || !info){
        alert("missing input")
    }else{
        taskadd(title,info);
        settitle('');
        setinfo('');
    }

}

    return (
        <div className='container'>
            <h4 >Get the task in</h4>
            <div className='card col-6 bg-light'>
            <form onSubmit={submit} className='m-2 d-flex flex-column justify-content-center align-items-center'>
                <div className="mb-3 col-6">
                    <input type="text " value={title}  onChange={(e)=>{settitle(e.target.value)}} className="form-control" id="title" aria-describedby="emailHelp" placeholder='Task title'/>
                </div>
                <div className="mb-3 col-6">
                    <input type="text" value={info} onChange={(e)=>{setinfo(e.target.value)}} className="form-control" id="info" placeholder='Information'/>
                </div>
                <button type="submit" className="btn btn-primary">Submit</button>
            </form>
            </div>
        </div>
    )
}

export default Addtask
