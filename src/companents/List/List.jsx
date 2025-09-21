import Button from "../Button/Button";
import "./style.css"

const List = (props) => {
     return (
          <div>
               {props.todos.map((todo) => (
                    <li key={todo.id}>
                         {todo.text}
                         <Button onClick={() => props.handleDeletetodo(todo.id)} title="delete"/>
                              
                         
                    </li>
               ))}

          </div>
     )
}

export default List;
