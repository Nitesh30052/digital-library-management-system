import {useState,useEffect} from "react"

import studentsData from "../data/studentsData"

import StudentCard from "../components/StudentCard"

import "./Books.css"


function Students(){


const [students,setStudents]=useState(()=>{


const savedStudents =
localStorage.getItem("students")


return savedStudents
? JSON.parse(savedStudents)
: studentsData


})




useEffect(()=>{


localStorage.setItem(

"students",

JSON.stringify(students)

)


},[students])





function deleteStudent(id){


const updatedStudents = students.filter(

student => student.id !== id

)


setStudents(updatedStudents)


}




return(

<div>


<h1 className="page-title">
Students Management
</h1>




<div className="books-container">


{


students.map(student=>(


<StudentCard

key={student.id}

student={student}

deleteStudent={deleteStudent}

/>


))


}


</div>


</div>

)


}


export default Students