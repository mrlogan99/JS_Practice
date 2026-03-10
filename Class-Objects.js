// Ek Student class banao jisme:
// 1. naam aur marks ho
// 2. ek method ho — introduce()
//    jo print kare "Mera naam ___ hai, marks ___ hain"

class Student {
  constructor(naam, marks) {
    this.naam = naam;
    this.marks = marks;
  }

  introduce() {
    console.log(`${this.naam} mera naam hai`)
    console.log(`${this.marks} mera marks hai`)
  }
}

let s1 = new Student("Rahul", 80);
let s2 = new Student("Priya", 90);

s1.introduce();  // "Mera naam Rahul hai, marks 80 hain"
s2.introduce();  // "Mera naam Priya hai, marks 90 hain"



// Animal class same rahegi

// 3 classes banao:
// 1. Dog   — "Woof!"
// 2. Cat   — "Meow!"
// 3. Cow   — "Moo!"


class Animal {
  constructor(naam) {
    this.naam = naam;
  }
  awaaz() {
    console.log(`${this.naam} kuch bola!`);
  }
}

// Cat class banao jo Animal se extend kare
// Cat ki awaaz = "Meow!"

class Cat extends Animal {
   constructor(naam){
    super(naam); // Animal ka constructor chalaya
   }

   awaaz() {
    console.log(`${this.naam} ne bola: Meow!`);
  }
}


class Dog extends Animal{
    constructor(naam){
        super(naam);
    }

    awaaz(){
        console.log(`${this.naam} ne bola: Bhaao Bhaao!`);
    }
}


class Cow extends Animal{
    constructor(naam){
        super(naam);
    }
    awaaz(){
         console.log( `${this.naam} ne bola : moooo mooo!`);
    }
}

// Phir teeno ka array banao:
let animals =[
    new Cat ("Mochi"),
    new Dog ("Bruno"),
    new Cow ("Gauri")
];


// forEach se sab ki awaaz nikalo:
animals.forEach(animal => animal.awaaz());
