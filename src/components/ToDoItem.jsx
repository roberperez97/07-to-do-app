import { Check, Trash2 } from 'lucide-react';

export const ToDoItem = ({ todo, onToggle, onDelete }) => {
    return (
        <div className="flex items-center justify-between p-3 bg-white rounded-lg shadow-sm border border-gray-100 gap-2">
            <div className="flex items-center gap-3">
                <button
                    onClick = {()=> onToggle(todo.id)}
                    className = {`w-5 h-5 rounded-full flex items-center justify-center ${todo.completed ? 'bg-green-500 text-white' : 'border border-gray-300'}`}
                >
                    {todo.completed && <Check size={14} />}
                </button>
                <span className={`${todo.completed ? 'line-through text-gray-400' : 'text-gray-700'}`}>
                    {todo.text}
                </span>
            </div>
            <button
                onClick = {()=> onDelete(todo.id)}
                className = "text-gray-400 hover:text-red-500 transition-colors"
            >
                <Trash2 size={16} />
            </button>
        </div>
    )
}