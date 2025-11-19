/*
Treehouse Techdegree:
FSJS Project 2 - Data Pagination and Filtering
*/


//selectors

let studentList = document.querySelector(".student-list");
let btnList = document.querySelector(".link-list");

let numberOfElements = 5;



function populateStudents(arr){

   studentList.innerHTML = "";
   arr.map((student) => createCard(student))
   .forEach((student) =>{
      studentList.append(student);
   });
   }

function createCard(student){

   let card = document.createElement("li");
   card.innerHTML = `<div class=""student-details>
   <img class="student-photo" src=${student.picture.medium}>
   <h3 class="student-name">${student.name.first}</h3>
   </div>
   <span class="student-email">${student.email}</span>
   <span class="join-date">Joined: ${student.registered.date}</span>`;

   return card;
}


//pagination function
function pagination(elemente, pagina, perPagina){
   let studentArr = [];

   for(let i= perPagina*(pagina-1); i<perPagina * pagina && i<elemente.length; i++){
      studentArr.push(elemente[i]);
   }

   return studentArr;
}


// create button function
function createButton(btnNum){
   let btn = document.createElement('li');
   btn.innerHTML = `<button type="button" class="button">${btnNum}</button>`;

   return btn;
}

function attachButtons(perPagina){     //perPagina = nr.butoane
   btnList.innerHTML = "";
   for(let i =1; i<data.length/ perPagina + 1; i++){
      btnList.append(createButton(i));
   }

}

function loadStudents(){

   fetch('https://randomuser.me/api/?results=100')
   .then(response => response.json())
   .then(data => {
      let students = data.results;      //define data.results here as students variable  
      // populateStudents(students);
      // populateStudents(pagination(students, 3, 5));
      return students;
   })
   .catch(err =>{
      console.log(err);
   })
}


/*
For assistance:
   Check out the "Project Resources" section of the Instructions tab: https://teamtreehouse.com/projects/data-pagination-and-filtering#instructions
   Reach out in your Slack community: https://treehouse-fsjs-102.slack.com/app_redirect?channel=unit-2
*/



/*
Create the `showPage` function
This function will create and insert/append the elements needed to display a "page" of nine students
*/



/*
Create the `addPagination` function
This function will create and insert/append the elements needed for the pagination buttons
*/



// Call functions
