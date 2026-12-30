# Experiment 8: MongoDB CRUD Operations

## Aim
To perform Insert, Read, Update and Delete operations on the `studentDB.students` collection using MongoDB.

## 1. Insert 5 Student Records

```javascript
db.students.insertMany([
    { rollNo: 102, name: "Aman Sharma", age: 19, course: "B.Tech", branch: "CSE" },
    { rollNo: 103, name: "Rahul Verma", age: 22, course: "B.Tech", branch: "IT" },
    { rollNo: 104, name: "Priya Singh", age: 21, course: "B.Tech", branch: "CSE" },
    { rollNo: 105, name: "Ankit Kumar", age: 20, course: "B.Tech", branch: "ECE" },
    { rollNo: 106, name: "Neha Gupta", age: 23, course: "B.Tech", branch: "CSE" }
])
```

## 2. Find All Students Older Than 20

```javascript
db.students.find({ age: { $gt: 20 } })
```

## 3. Update a Student's Age Using $set

```javascript
db.students.updateOne(
    { rollNo: 103 },
    { $set: { age: 24 } }
)
```

## 4. Delete One Student

```javascript
db.students.deleteOne({ rollNo: 102 })
```

## Result

Successfully performed Insert, Read, Update and Delete (CRUD) operations on the `studentDB.students` collection using MongoDB.