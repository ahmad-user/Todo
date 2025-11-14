**Update data**
POST http://localhost:8080/todos

{
  "title": "Simpan todo",
  "completed": "Yes"
}

**get**
GET http://localhost:8080/todos

**Get by id**
GET http://localhost:8080/todos/1

**Update data**
PUT http://localhost:8080/todos/1

{
  "title": "Simpan todo",
  "completed": "Yes"
}

**Delete data**
DELETE http://localhost:8080/todos/1