const Tasks = [
    {id: 1, name: 'Tarea 1', completed: false},
    {id: 2, name: 'Tarea 2', completed: false}
];

function getAllTask(){
    return Tasks;
}

function createTask({name}){
    const newTask = {
        id: Tasks.length + 1,
        name: name,
        completed: false
    };
    Tasks.push(newTask);
    return newTask;
}

function updateTask(id, {name, completed}){
    id = Number(id);
    const taskIndex = Tasks.findIndex(task => task.id === id);
    if(taskIndex === -1) return null;
    Tasks[taskIndex] = {
        id,
        name: name !== undefined ? name : Tasks[taskIndex].name,
        completed: completed !== undefined ? completed : Tasks[taskIndex].completed
    };
    return Tasks[taskIndex];
}

const deleteTask = (id) => {
    id = Number(id);
    const taskIndex = Tasks.findIndex(task => task.id === id);
    if(taskIndex === -1) return false;
    Tasks.splice(taskIndex, 1);
    return true;
}

module.exports = {
    getAllTask,
    createTask,
    updateTask,
    deleteTask
};