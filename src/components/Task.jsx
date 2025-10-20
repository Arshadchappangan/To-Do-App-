
function Task({task,toDos,setToDos,showNotification,setToDo,setEditId}) {

    let handleDelete = (taskId) => {
        swal({
            title: "Are you sure?",
            text: "Once deleted, you cannot recover this task!",
            icon: "warning",
            buttons: true,
            dangerMode: true,
        })
        .then((willDelete) => {
            if (willDelete) {
                setToDos(toDos.filter(obj => obj.id !== taskId));
                showNotification('Task deleted from the list','error');
            }
        });
    };

  return (
    <>
      <input onChange={(e) => {

        setToDos(toDos.map(obj => {
            if(obj.id === task.id) obj.status = e.target.checked;
            return obj;
        }))

        if(e.target.checked) showNotification("Task marked as 'Completed'","success");
        else showNotification("Task marked as 'Not Completed'",'error')

        }} value={task.status} type="checkbox" className="task-checkbox" />

        <span className={task.status ? "task-text-completed" : "task-text"}>{task.value}</span>

        <button onClick={() => {
            setToDo(task.value)
            setEditId(task.id)
            }
        } className="update-button" aria-label="Update task"><i className="fa-solid fa-pen-to-square edit"></i></button>

        <button 
            onClick={()=> handleDelete(task.id)} 
            className="delete-button" 
            aria-label="Delete task">
            <i className="fa-solid fa-trash delete"></i>
        </button>
    </>
  )
}

export default Task
