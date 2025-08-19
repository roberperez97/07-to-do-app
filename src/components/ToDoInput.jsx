import { Plus } from 'lucide-react';
import { useState } from 'react';

export const ToDoInput = ({ onAdd }) => {
    const [inputValue, setInputValue] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if(inputValue.trim()){
            onAdd(inputValue.trim());
            setInputValue('')
        }
    }

    return (
        <form onSubmit={handleSubmit} className='flex gap-2 mb-6'>
            <input type="text" placeholder="Add a new task" className='flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent' value={inputValue} onChange={(e) => setInputValue(e.target.value)}/>
            <button type="submit" className='flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors'>
                <Plus size={18} />
                Add
            </button>
        </form>
    )
}