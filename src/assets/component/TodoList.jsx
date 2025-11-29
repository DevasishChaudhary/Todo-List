import React, { useState } from 'react'

const TodoList = () => {
     const [tasks, setTasks]= useState([]);
    const [newtasks, setNewTasks]= useState("");

    function inputHandler(event){
        setNewTasks(event.target.value);

    }

    function addTask(){
        if(!newtasks.trim()){
            return;
        }
        setTasks([...tasks, newtasks]);
        setNewTasks("");
    }

    function deleteTask(index){
        const deleteConfirm= confirm("Are you sure you want to delete this task");
        if(deleteConfirm){
        const temp= [...tasks];
        temp.splice(index, 1);
        setTasks(temp);
        }

        // setTasks(tasks.filter( (_,i)=> i!= index ));
    }

    function moveUp(index){
        if(index===0){return};
        const tempt= [...tasks];
       [tempt[index], tempt[index-1]]= [tempt[index-1],tempt[index]] ;
       setTasks(tempt); 
       
    }
    function moveDown(index){
        if(index===tasks.length-1){return};
        const tempd= [...tasks];
        [tempd[index],tempd[index+1]]= [tempd[index+1], tempd[index]];
        setTasks(tempd);


    }
    
  return (
    <div className='todo'>
        <h1>To-DO-Lists</h1>
        <div className='outer'>
            <input type="text" placeholder='Enter your tasks here....' onChange={inputHandler} value={newtasks}/>
            <button className='addBtn'onClick={addTask}>Add</button>
        </div>

        <ol>
            {tasks.map((task, index)=>
            <li key={index}>
                <span>{task}</span>
            <button className='delBtn' onClick={()=>deleteTask(index)}>Delete</button>
            <button className='delBtn' onClick={()=> moveUp(index)}>UP</button>
            <button className='delBtn' onClick={()=> moveDown(index)}>DOWN</button>
            </li>
            
            )}
        </ol>
    </div>
  )
}

export default TodoList