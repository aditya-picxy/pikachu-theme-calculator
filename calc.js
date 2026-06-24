
const buttons = document.querySelectorAll('button');//save all buttons in variable
const display = document.querySelector('.js-display'); //add up the values 789


buttons.forEach((button) => {//loop through that variable
    button.addEventListener('click', () => { //add event listener to every variable when clicked 
        let value = button.innerText; //when button clicked the innerText of button is stored in value in form of string (innerText returns string)

        if (value === 'AC') {
            display.innerText = '';
            
            return; //AC? Yes -> Clear and stop || No -> Continue normal logic
        }
        if (value === '=') {
            display.innerText = eval(display.innerText)
            return; 
        }
        //other than ac and = ? use these statements
        if (display.innerText === '0') {
            display.innerText = value; //no += because it would add 0
        }
        else {
            display.innerText += value;
        }
        
    });
    
});

/*
Project #1: Calculator
Status: Completed

What I learned:
- querySelector
- querySelectorAll
- Event listeners
- Grid
- Flexbox
- DOM updates
- if/else
- return
- eval*/