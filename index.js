const { ApolloServer } = require('apollo-server');
const typeDefs = require('./schemas/TasksSchema');
const resolvers = require('./controllers/TasksController');

const server = new ApolloServer({ typeDefs, resolvers });

server.listen().then(({ url }) => {
    console.log(`🚀 Server ready at ${url}`);
});