const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

const app = express();
const PORT = 4000;

let students = [
    { id: '1', name: 'Rudra', course: 'CSE' },
    { id: '2', name: 'Rohan', course: 'IT' }
];

const schema = buildSchema(`
    type Student {
        id: ID
        name: String
        course: String
    }

    type Query {
        hello: String
        students: [Student]
        student(id: ID!): Student
    }

    type Mutation {
        addStudent(name: String!, course: String!): Student
    }
`);

const root = {
    hello: () => 'Welcome to GraphQL API',

    students: () => students,

    student: ({ id }) => students.find(student => student.id === id),

    addStudent: ({ name, course }) => {
        const student = {
            id: String(students.length + 1),
            name,
            course
        };

        students.push(student);
        return student;
    }
};

app.use('/graphql', graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
}));

app.listen(PORT, () => {
    console.log(`GraphQL server running at http://localhost:${PORT}/graphql`);
});