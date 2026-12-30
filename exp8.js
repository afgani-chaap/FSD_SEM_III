use studentDB
db.students.insertMany([
  { name: 'Aman', age: 19, course: 'CSE' },
  { name: 'Riya', age: 21, course: 'CSE-DS' },
  { name: 'Karan', age: 22, course: 'IT' },
  { name: 'Neha', age: 20, course: 'ECE' },
  { name: 'Vikas', age: 23, course: 'CSE' }
])
db.students.find({ age: { $gt: 20 } })
db.students.updateOne({ name: 'Aman' }, { $set: { age: 20 } })
db.students.deleteOne({ name: 'Vikas' })
db.students.find()
