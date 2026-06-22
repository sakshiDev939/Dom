////attributes and properties 
////--setAttributes, getAttributes , removeAttributes , hasAttributes;
////With data --*name
////input.value(property, current state ) vs input.getAttribute ("value");



// const h3 = document.querySelector("#id1");


// h3.setAttribute("width", "200px");

// console.log(h3.getAttribute("width"));

// // h3.removeAttribute("class");

// let  res = h3.getAttribute("class");


// console.log(res);

// console.log(h3.hasAttribute("class"));


// const userCard = document.querySelector("#user_card");

// console.log(userCard.getAttribute("data-user-id"));

// userCard.dataset.userId = "678";

// console.log(userCard.getAttribute("data-user-id"));


// const inp = document.querySelector("input");
// const btn = document.querySelector("button");


// btn.addEventListener('click', () => {
//  console.log("this is inp.value->",inp.value);
//   console.log("this is via attribute->",inp.getAttribute("value"));
// });


////Creating inserting and removing element

const main = document .querySelector("main");

let footer = document.createElement("footer");
const span = document.createElement("span");

span.innerHTML = "hey I am  <i>dynamic...</i>";

main.append(footer , span);