import {useState} from 'react'
import swal from 'sweetalert'
import '../App.css'
import Input from './input';
import Task from './Task';

function TodoContainer() {

    const [toDos,setToDos] = useState([]);
    const [toDo,setToDo] = useState('');
    const [editId,setEditId] = useState(null);
    const [notification,setNotification] = useState({message : '',type : ''});

    let active = toDos.reduce((tot,curr) => curr.status !== true ? tot+=1 : tot+=0,0)

    let showNotification = (message,type) => {
        setNotification({message,type});
        setTimeout(() => setNotification({message:'',type:''}),2500);
    } 

    let clearList = () => {
        swal({
        title : 'Are you sure?',
        text : 'Once confirmed, you will lose all your tasks',
        icon : 'warning',
        buttons:true,
        dangerMode:true
        })
        .then((willDelete) => {
        if(willDelete) {
            showNotification('Your list is cleared','error');
            setToDos([]);
        }
        })
    }


  return (

      <>
        <Input 
          toDo={toDo} 
          setToDo={setToDo} 
          toDos={toDos} 
          setToDos={setToDos} 
          editId={editId}
          setEditId={setEditId}
          showNotification={showNotification}
          />
        
        <p id="task-counter">You have {active} tasks pending out of {toDos.length}</p>

        {
          toDos.length > 0 &&
          <ul id="task-list">
          {
            toDos.map((task) => {
              return (
                <li className="task-item" key={task.id}>
                  <Task 
                    task={task}
                    toDos={toDos}
                    setToDos={setToDos}
                    showNotification={showNotification}
                    setToDo={setToDo}
                    setEditId={setEditId}
                    />
                </li>
              )
            })
          }
        </ul>
        }

          {
            toDos.length > 1 && <button onClick={clearList} id="clear-all">Clear All</button>
          }
        

        {
          notification.message && 
          <div className={`notification ${notification.type}`}>{notification.message}</div>
        }
        </>
  )
}

export default TodoContainer

