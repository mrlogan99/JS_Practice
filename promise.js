let game = new Promise(function(resolve, reject) {
    setTimeout(function()  {
        resolve("game chalu");
        
    }, 5000);
  });

 game
  .then(function(msg) {      // { andar aata hai
    console.log(msg);
  })
  .catch(function(err) {     // .catch chain hota hai
    console.log(err);
  });