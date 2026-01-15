import React, { useState } from 'react'

const ToDoList: React.FC = () => {

    interface toDo{
        id: number,
        text: string,
        complite:boolean
     }
 
    const [todos, setTodos] = useState<toDo[]>([
        { id: 1, text: "ALEX", complite: false },
        {id:2, text:"JALEX", complite:false},
        {id:3, text:"LALEX", complite:false}
    ])


    const [tex, setTex] = useState<string>("")
    
    const addUser = () => {
        const obj: toDo = {
            id: Date.now(),
            text: tex,
            complite:false
        }
        setTex("")
        setTodos([...todos, obj])
    }

   
    

    const deleteUser = (id:number | string) => {
        setTodos(
            todos.filter((e) => {
                  return e.id !== id
              })
        )
    }
     
    
    const checkUser = (id: number) => {
        setTodos(
            todos.map((el) => {
                if (el.id === id) {
                      return { ...el, complite: !el.complite };
                }
                return el
              })
          )
   }
    
    
    

  return (
      <div>
          <input value={tex} onChange={(e)=>setTex(e.target.value)} type="text" />
          <button onClick={()=>addUser()}>ADD</button>
          {
              todos.map((e) => {
                  return (
                    <div key={e.id}>
                          <h1 className='' onClick={() => checkUser(e.id)} style={{ textDecoration: e.complite ? "line-through" : "none"}}>{e.text}</h1>
                          <button onClick={() => deleteUser(e.id)}>delete</button>
                           
                    </div>
                  );
              })
          }
    </div>
  )
}

export default ToDoList