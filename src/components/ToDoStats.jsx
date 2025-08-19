export const ToDoStats = ({todos}) => {
    const totalTodos = todos.length;
    const completedTodos = todos.filter(todo => todo.completed).length;
    const pendingTodos = totalTodos - completedTodos;

  return (
    <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg mb-6 gap-2">
      <div className="text-sm text-gray-600">
        <span className="font-medium">Total: {totalTodos}</span>
      </div>
      <div className="text-sm text-gray-600">
        <span className="font-medium text-green-600">Completadas: {completedTodos}</span>
      </div>
      <div className="text-sm text-gray-600">
        <span className="font-medium text-orange-600">Pendientes: {pendingTodos}</span>
      </div>
    </div>
  );
}