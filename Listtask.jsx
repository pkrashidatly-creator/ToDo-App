import React from 'react'

function Listtask({task,index,removeTask}) {//reseve the props
  return (
    <div className='lits-container'>
      <div className='list-task'> 
       {task.title}
       <button className='delete-btn' onClick={()=>removeTask(index)}  >Delete</button>
      </div>
       
    </div>
  )
}

export default Listtask
