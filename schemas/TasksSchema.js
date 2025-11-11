const { gql } = require('apollo-server');

const typeDefs = gql`
    """Definicion del esquema para tareas"""
    type Task {
        """Identificador unico de la tarea"""
        id: ID!
        """Nombre de la tarea"""
        name: String!
        """Estado de la tarea"""
        completed: Boolean!
    }

    type Query {
        """Obtiene todas las tareas"""
        getAllTask: [Task]
    }

    type Mutation {
        """Crea una nueva tarea"""
        createTask(name: String!): Task
        """Actualiza una tarea existente"""
        updateTask(id: ID!, name: String, completed: Boolean): Task
        """Elimina una tarea"""
        deleteTask(id: ID!): Boolean
    }
`;

module.exports = typeDefs;