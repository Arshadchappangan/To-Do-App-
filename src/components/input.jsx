
function Input({toDo,toDos,setToDo,setToDos,editId,setEditId,showNotification}) {
  return (
    <div className="input-section">
        <input value={toDo} onChange={(e) => setToDo(e.target.value)} type="text" id="task-input" placeholder="Add a new task..."/>
        <button onClick={() => {
        if (editId) {
            setToDos(toDos.map(task => 
            task.id === editId ? {...task,value:toDo} : task
        ))
            showNotification('Task Updated Successfully','info')
            setEditId(null);
        } else {
            showNotification('Task Added Successfully','success');
            setToDos([...toDos,{id:Date.now(), value:toDo,status:false}]);
        }
        setToDo('');
        }} id="add-button">{editId ? 'Update' : 'Add'}</button>
    </div>
  )
}

export default Input
