let Display = document.getElementById("display")

function toDisplay(input){
    Display.value += input
}

function Clear(){
    Display.value ="";
}

function Calculate(){
   try{
    let result= eval(Display.value);
    Display.value = result.toFixed(5);
   }

  catch(error)
  {
    Display.value = "tharkuri dei"
  }
   
}