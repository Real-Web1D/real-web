function login() {

   //Email: seiyareal37_gmail.com// Error Message: your email is incorrect
   //Password: seiyareal0906 //Error Message: your password is incorrect

   let email = document.getElementById("email").value;
   let password = document.getElementById("password").value;

   console.log("You enter:" + " " + email);
   console.log("You enter:" + " " + password);

      if(email==="seiyareal37_gmail.com"){
       console.log("Your email is correct " + email);
      } else{
       console.log("Your email is incorrect")
      }

      if(password==="seiya_123"){
       console.log("Your password is correct " + password);
      } else{
       console.log("Your password is incorrect");
      } 

      if(email==="seiyareal37_gmail.com" && password==="seiya_123"){
         console.log("Your email and password is correct");
      }
      if(email!=="seiyareal37_gmail.com" && password!=="seiya_123"){
          console.log("Your email and password is incorrect");
      }
      if(email!=="seiyareal37_gmail.com" && password==="seiya_123"){
          console.log("Your email is incorrect");
      }
      if(email==="seiyareal37_gmail.com" && password!=="seiya_123"){
          console.log("Your password is incorrect");
      }

      













   }


