import { ToDoItem } from './ToDoItem';

export const ToDoList = ({todos, onToggle, onDelete }) => {
    if(todos.length === 0){
        return (
            <div className="text-center py-6">
                <p className="text-gray-500 font-medium">¡Todo completado! Agrega tu primera tarea.</p>
            </div>
        )
    }
    
    return (
        <div className="space-y-2">
            {todos.map((todo) => (
                <ToDoItem
                    key={todo.id}
                    todo={todo}
                    onToggle={onToggle}
                    onDelete={onDelete}
                />
            ))}
        </div>
    )
}