let maths=+prompt(
  `choose any one option by selecting the number,
  1)Forward Counting
  2)Backward Counting
  3)Multiplication
  4)Even Number
  5)Odd Number
  `)
let startNum, endNum, num;

if (maths === 1 || maths === 2 || maths === 4 || maths === 5) {
  startNum = +prompt("Enter start number:");
  endNum = +prompt("Enter end number:");
}

if (maths === 3) {
  num = +prompt("Enter number for multiplication table:");
}
let box = document.getElementById("box");

function forwardCounting(start, end) {
  let ul = document.createElement("ul");
let hd=document.createElement('h2');
hd.innerText='Forward Counting'
box.appendChild(hd)
  for (let i = start; i <= end; i++) {
    let li = document.createElement("li");
    li.innerText = i;
    ul.appendChild(li);
  }

  box.appendChild(ul);
}


function backwardCounting(start, end) {
  let ul = document.createElement("ul");
let hd=document.createElement('h2');
hd.innerText='Backward Counting'
box.appendChild(hd)

  for (let i = start; i >= end; i--) {
    let li = document.createElement("li");
    li.innerText = i;
    ul.appendChild(li);
  }

  box.appendChild(ul);
}

function multiplicationTable(startNum) {
  let ul = document.createElement("ul");
let hd=document.createElement('h2');
hd.innerText='Multiplication Table'
box.appendChild(hd)

  for (let i = 1; i <= 10; i++) {
    let li = document.createElement("li");
    li.innerText = `${num} x ${i} = ${num * i}`;
    ul.appendChild(li);
  }

  box.appendChild(ul);
}

function evenNumbers(startNum, endNum) {
  let ul = document.createElement("ul");
let hd=document.createElement('h2');
hd.innerText='Even Numbers'
box.appendChild(hd)
  for (let i = startNum; i <= endNum; i++) {
    if (i % 2 === 0) {
      let li = document.createElement("li");
      li.innerText = i;
      ul.appendChild(li);
    }
  }

  box.appendChild(ul);
}

function oddNumbers(startNum, endNum) {
  let ul = document.createElement("ul");
let hd=document.createElement('h2');
hd.innerText='Odd Numbers'
box.appendChild(hd)

  for (let i = startNum; i <= endNum; i++) {
    if (i % 2 !== 0) {
      let li = document.createElement("li");
      li.innerText = i;
      ul.appendChild(li);
    }
  }

  box.appendChild(ul);
}

if (maths === null || maths.trim() === "") {
  box.innerText = "No option selected";
} 
else {
  maths = Number(maths);

  if (maths === 1) {
    forwardCounting(startNum, endNum);
  } 
  else if (maths === 2) {
    backwardCounting(startNum, endNum);
  } 
  else if (maths === 3) {
    multiplicationTable(num);
  } 
  else if (maths === 4) {
    evenNumbers(startNum, endNum);
  } 
  else if (maths === 5) {
    oddNumbers(startNum, endNum);
  } 
  else {
    box.innerText = "Invalid option";
  }
}