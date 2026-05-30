function StudentCard({student,deleteStudent}){


return(

<div className="book-card">


<h2>{student.name}</h2>


<p>
Department : {student.department}
</p>


<p>
Email : {student.email}
</p>



<button

onClick={()=>deleteStudent(student.id)}

>

Delete

</button>


</div>

)

}


export default StudentCard