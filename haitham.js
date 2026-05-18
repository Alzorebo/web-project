const display = document.getElementById("display");

function appendValue(value){
  display.value += value;
}

function clearDisplay(){
  display.value = "";
}

function deleteLast(){
  display.value = display.value.slice(0, -1);
}

function calculate(){

  try{

    // Division by zero check
    if(display.value.includes("/0")){
      display.value = "Error";
      return;
    }

    display.value = eval(display.value);

  }catch(error){
    display.value = "Error";
  }

}