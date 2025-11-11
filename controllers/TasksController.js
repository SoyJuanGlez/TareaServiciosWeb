const TasksModel = require('../models/TasksModel');
const { sendTaskCompletedEmail } = require('../utils/emailService');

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
        updateTask: async (_, { id, name, completed }) => {
            const updatedTask = TasksModel.updateTask(id, { name, completed });

            if (updatedTask && updatedTask.completed === true) {
                await sendTaskCompletedEmail(updatedTask);
            }

            return updatedTask;
        },
        deleteTask: (_, {id}) => {
            return TasksModel.deleteTask(id);
        }
    }
}

module.exports = resolvers;