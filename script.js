const buttonsEl=document.querySelectorAll(".buttons button");
const inputEl=document.getElementById("result");

for(let i=0;i<buttonsEl.length;i++){
    buttonsEl[i].addEventListener("click",()=>{
        const buttonVal=buttonsEl[i].textContent;
        if(buttonVal=='C'){
            clearResult();
        }else if(buttonVal==="="){
            calculateResult();
        }else{
            appendVal(buttonVal);
        }
    });
}
function clearResult(){
    inputEl.value="";
    scrollToEnd();
} 
function  calculateResult(){
     try {
        inputEl.value = eval(inputEl.value);
        scrollToEnd();
    } catch {
        inputEl.value = "Error";
        scrollToEnd();
    }
} 
function appendVal(buttonVal){
     inputEl.focus();   
    let pos = inputEl.selectionStart; 
     let text = inputEl.value;  
     inputEl.value = text.slice(0, pos) + buttonVal + text.slice(pos); 
     inputEl.selectionStart = inputEl.selectionEnd = pos + buttonVal.length; 
     scrollToEnd();
}
function scrollToEnd() {
    inputEl.scrollLeft = inputEl.scrollWidth;
}