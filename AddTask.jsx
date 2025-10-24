// export default Addtask
import React, { useState } from 'react'

function Addtask({ Addtask }) { // destructure props
  const [value, setValue] = useState("")

  const addItem = () => {
    if (value.trim()) {
      Addtask(value)
      setValue("")
    }
  }

  return (
    <>
      <div className='input-container'>
        <input
          type="text"
          className='input'
          placeholder='Add new task'
          value={value}
          onChange={(e) => setValue(e.target.value)} // ✅ fixed
        />
        <button className='btn' onClick={addItem}>Add</button>
      </div>
    </>
  )
}

export default Addtask
