// const correctAnswers = ['B', 'B', 'B', 'B'];
// const form = document.querySelector('.quiz-form');
// const result = document.querySelector('.result')

// form.addEventListener('submit', e => {
//     e.preventDefault();

//     let score = 0;
//     const userAnswer = [form.q1.value, form.q2.value, form.q3.value, form.q4.value];

//     userAnswer.forEach((answer, index) => {
//         if(answer === correctAnswers[index]){
//             score += 25;
//         }

// });
// scrollTo(0,0);
// result.querySelector('span').textContent = `${score}%`;
// result.classList.remove('d-none');

// let output = 0;
// const timer = setInterval(() => {
//     result.querySelector('span').textContent = `${output}%`
//     if (output === score){
//         clearInterval(timer);
//     }
//     else{
//         output++;
//     }
// }, 10)


// });


// const products = [
//     {name: 'gold star', price: 30}, 
//     {name: 'green shell', price: 10},   
//     {name: 'red shell', price: 40},   
//     {name: 'banana skin', price: 5},   
//     {name: 'mushroom', price: 50},     

// ];

// const filtered = products.filter(product => product.price > 20);

// const promos = filtered.map(product => {
//     return `the ${product.name} is ${product.price / 2} pounds`;
// });

// console.log(promos);


// const addForm = document.querySelector('.add');
// const list = document.querySelector('.todos');

// const generateTemplate = todo => {
//     const html = `
//     <li class="list-group-item d-flex justify-content-between align-items-center text-light">     
//       <span>${todo}</span>
//         <i class="far fa-trash-alt delete"></i>
//       </li>
//     `;
//     list.innerHTML += html
// }
// addForm.addEventListener('submit', e =>{
//     e.preventDefault();
//     const todo = addForm.add.value.trim();
   

//     if(todo.length){
//          generateTemplate(todo);
//          addForm.reset();
//     }
// });


// // delete todos

// list.addEventListener('click', e => {
//     if(e.target.classList.contains('delete')){
//         e.target.parentElement.remove();
//     }

// });


// const search = document.querySelector('.search input');


// const filterTodos = (term) => {



// Array.from(list.children)
//     .filter((todo) => !todo.textContent.includes(term))
//     .forEach((todo) => todo.classList.add('filtered')); 


// Array.from(list.children)
//     .filter((todo) => todo.textContent.includes(term))
//     .forEach((todo) => todo.classList.remove('filtered'));   
    

// };

// // keyup event


// search.addEventListener('keyup', () => {
//     const term = search.value.trim();
//     filterTodos(term);
// }); 

// const userone = {
//     name: 'Zainab',
//     email: 'zainab@gmail.com',
//     login(){
//         console.log(this.email, 'has logged in');
//     },
//     logout(){
//         console.log(this.email, 'has logged out');
//     }
// };

// function double(num){
//     console.log(num*2)
// }

// function double(num){
//     return(num*2)
// }


// console.log(double(5))
// let result = double(5)

function temp (celcius) {
   let result = (celcius * 9/5) + 32;
    return result
}

console.log(temp(0));
console.log(temp(100));

prompt()