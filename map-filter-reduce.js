let numbers = [1, 2, 3, 4, 5];

let doubled = numbers.map(num => num * 2);
console.log(doubled);   // [2, 4, 6, 8, 10]

let big = numbers.filter(num => num > 3);
console.log(big);       // [4, 5]

let product = numbers.reduce((total, num) => total * num, 1);
console.log(product);   // 120

let sum = numbers.reduce((total, num) => total + num, 0);
console.log(sum);       // 15


//## 🔑 Reduce Yaad Karne Ka Trick

//reduce = ek piggy bank 🐷

//total = piggy bank mein kitna hai
//num   = abhi kitna daala
//0     = shuruat mein kitna tha

//(total, num) => total + num, 0
//    ↑     ↑                  ↑
//bank  daala            khaali shuru 



// let students = [
//   { naam: "Rahul", marks: 80 },
//   { naam: "Priya", marks: 90 },
//   { naam: "Amit",  marks: 70 },
//   { naam: "Neha",  marks: 85 },
// ];


// let totalmarks = students.reduce((total , student) => total + student.marks ,0) 
//     console.log(totalmarks);



let students = [
  { naam: "Rahul", marks: 80 },
  { naam: "Priya", marks: 90 },
  { naam: "Amit",  marks: 70 },
  { naam: "Neha",  marks: 85 },
];

// 1. map    — har student ka naam nikalo
//             result: ["Rahul", "Priya", "Amit", "Neha"]

let naame = students.map( newname => newname.naam)
console.log(naame)

// 2. filter — sirf woh jo 80 se zyada laye
//             result: [{Priya, 90}, {Neha, 85}]

let maxmarks = students.filter( morethan80 => morethan80.marks > 80)
console.log(maxmarks)

// 3. reduce — average marks nikalo
//             hint: pehle total, phir /4
//             result: 81.25

let avgmarks = students.reduce(( total , averagemarks ) => total + averagemarks.marks / 4 ,0)
console.log(avgmarks)

//another way total then average

let total = students.reduce(( sum , am) => sum + am.marks, 0) ;
let average = total / students.length
console.log (average)