// export default Todoapp
import React, { useState } from 'react'
import "./Todo.css"
// import AddTask from './AddTask'
import Addtask from './Addtask';
import Listtask from './Listtask'

function Todoapp() {
  const [tasks, setTasks] = useState([]);

  const AddTask = (title) => {
    const newtask = [...tasks, { title }];
    setTasks(newtask); // assign new value
  };
  const removeTask=(index)=>{
    const newtask=[...tasks]
    newtask.splice(index,1)
    setTasks(newtask)

  }

  return (
    <>
      <div className='todo-container'>
        <div className='header'>ToDo Appp</div>

        {/* ✅ use Addtask (lowercase t) because that’s the imported component */}
        <div className='addtask'>
          <Addtask Addtask={AddTask} />
          <div className='tasks'>
          {tasks.map((task, index) => (
            // ✅ Added key, and JSX comments fixed
            <Listtask key={index} task={task}  removeTask={removeTask} index={index}/>
          ))}
        </div>
        </div> 
      </div>
    </>
  );
}

export default Todoapp;

