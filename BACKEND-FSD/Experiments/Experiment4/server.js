const express = require("express");
const { graphqlHTTP } = require("express-graphql");
const { buildSchema } = require("graphql");

const app = express();
const PORT = 3000;

// GraphQL Schema
const schema = buildSchema(`
    type Student {
        id: Int
        name: String
        age: Int
        course: String
    }

    type Query {
        students: [Student]
        student(id: Int!): Student
    }
`);

// Student Data
const students = [
    { id: 1, name: "Rahul", age: 21, course: "CSE" },
    { id: 2, name: "Aman", age: 22, course: "IT" },
    { id: 3, name: "Priya", age: 20, course: "ECE" }
];

// Resolver Functions
const root = {
    students: () => students,
    student: ({ id }) => students.find(student => student.id === id)
};

// GraphQL Endpoint
app.use("/graphql", graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
}));

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/graphql`);
});