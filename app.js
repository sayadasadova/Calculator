const display = document.querySelector(".display");
const buttons = document.querySelectorAll("button");
const spacialChars = ["%", "*", "/", "-", "+", "="];
let output = "";
const calculate = (btnValue) => {
    if(btnValue === "=" && output !== ""){
           output = eval(output.replace("%", "/100"));
    }else if(btnValue === "AC"){
           output = "";
    }else if(btnValue === "DEL"){
        output = output.toString().slice(0, -1);
    }else {
        if(output === "" && spacialChars.includes(btnValue)) return;
        output += btnValue;
    }
  display.value = output;
}
//console.log(display, buttons);

buttons.forEach(button => {
    button.addEventListener("click", e => calculate(e.target.dataset.value));
})