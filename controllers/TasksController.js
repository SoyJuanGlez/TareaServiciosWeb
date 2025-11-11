const TasksModel = require('../models/TasksModel');

const resolvers = {
    Query: {
        getAllTask: () => {
            return TasksModel.getAllTask();
        }
    },
    Mutation: {
        createTask: (_, {name}) => {
            return TasksModel.createTask({name});
        },
        updateTask: (_, {id, name, completed}) => {
            return TasksModel.updateTask(id, {name, completed});
        },
        deleteTask: (_, {id}) => {
            return TasksModel.deleteTask(id);
        }
    }
}

module.exports = resolvers;