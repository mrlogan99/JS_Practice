function makeGreeting(language) {
  // language yaad rahegi andar wale function ko!

  return function(naam) {
    if (language === "hindi") {
      console.log("Namaste " + naam);
    } else {
      console.log("Hello " + naam);
    }
  };
}

// ab use karo:
let hindiGreet = makeGreeting("hindi");
let englishGreet = makeGreeting("english");

hindiGreet("Rahul");    // Namaste Rahul
englishGreet("Rahul");  // Hello Rahul