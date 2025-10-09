//Seiya Real 

//if email and passwored are both correct - display a message  "Youur email and password is correct"
//if email is correct but passoword is incorrect - display a message " Your Email or password incorrect"
//if
//function login(){
  //let email = document.getElementById("email").value;
  //let pass = document.getElementById("password").valuueu;

  //console.log("Your enter the email;" + email);
  //console.log("uyYour enter the password;" + password);

  //if (email==="daversonegana52@gmail.com"){
    //console.log("Your emil is correct. ");
  //}else{
    //console.log("Your email is incorrec.");
    //document.getElementById("Error-msg").innerHTML = "Your email is incorrect.";
  //}
  //if (password==="@Daverson_Egana"){
    //console.log("Your password is correct. ");
  //}else{
    //console.log("Your password is incorrect. ");
    //document.getElementById("Error-pass").innerHTML = "Your password is incorrect.";
  //  }
  //daversonegana@gmail.com
  //@Daverson_Egana

//     }
function CheckRemark(){
let analyzeGrade
let Grade = document.getElementById("name");
let f_name = fullname.getElementById("Grade");
let t_grade = Grade;
let rusult = document.getElementById("checkRemark").value

if (Grade>=0 && Grade<=74){
console.log("Your Grade Is Field");
result.innerHTMl = "(D)Your Grades is Field ";
result.style.color="red";
}else if (Grade>=75 && Grade<=84){
console.log("(C)Your Grade Is Passed");
result.innerHTMl = "(C)Your Grades is passed"
result.style.color="yellow";
} else if(Grade>=85 && Grade<=90){
console.log("Your Grade Is Passed");
result.innerHTMl = "(B)Your Grades is passed ";
result.style.color="orange";
} if (Grade>=95 && Grade<=100)
console.log("Your Grade Is passed");{
result.innerHTMl = "(A)Your Grades is passed ";
result.style.color="Green";



}
}

