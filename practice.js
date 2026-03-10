async function getusers(){
  try{
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await response.json();
    users.forEach((user, index) => {
      if(index<3){
      console.log(user.name, user.email)
      }
    });
  } catch(error){
    console.log("Error:", error)

  }
}

getusers();
