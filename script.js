document.addEventListener("DOMContentLoaded", () => {
    const btns = document.querySelectorAll(".btn button")

    let num1 = 0;
    let num2 = 0;
    let opreator = "";
    let equals = 0;
    btns.forEach(btn => {
        btn.addEventListener("click", () => {
            const textbox = document.querySelector(".textbox span")

            if(equals > 0){
                equals = 0;
                textbox.textContent = "0";
            }

            switch(btn.textContent) {
                case "0":
                    if(textbox.textContent == "0"){
                        break
                    } else {
                        textbox.textContent += 0
                        break
                    }
                case "1":
                    if(textbox.textContent == "0"){
                        textbox.textContent = 1
                        break
                    } else {
                        textbox.textContent += 1;
                        break
                    }
                case "2":
                    if(textbox.textContent == "0"){
                        textbox.textContent = 2
                        break
                    } else {
                        textbox.textContent += 2;
                        break
                    }
                case "3":
                    if(textbox.textContent == "0"){
                        textbox.textContent = 3
                        break
                    } else {
                        textbox.textContent += 3;
                        break
                    }
                case "4":
                    if(textbox.textContent == "0"){
                        textbox.textContent = 4
                        break
                    } else {
                        textbox.textContent += 4;
                        break
                    }
                case "5":
                    if(textbox.textContent == "0"){
                        textbox.textContent = 5
                        break
                    } else {
                        textbox.textContent += 5;
                        break
                    }
                case "6":
                    if(textbox.textContent == "0"){
                        textbox.textContent = 6
                        break
                    } else {
                        textbox.textContent += 6;
                        break
                    }
                case "7":
                    if(textbox.textContent == "0"){
                        textbox.textContent = 7
                        break
                    } else {
                        textbox.textContent += 7;
                        break
                    }
                case "8":
                    if(textbox.textContent == "0"){
                        textbox.textContent = 8
                        break
                    } else {
                        textbox.textContent += 8;
                        break
                    }
                case "9":
                    if(textbox.textContent == "0"){
                        textbox.textContent = 9
                        break
                    } else {
                        textbox.textContent += 9;
                        break
                    }
                
                case "←":
                    if(textbox.textContent === "0"){
                        break
                    } else if(textbox.textContent <= 9){
                        textbox.textContent = "0"
                        break
                    } else {
                        textbox.textContent = textbox.textContent.slice(0, -1)
                        break
                    }
                case "÷":
                    num1 = textbox.textContent;
                    textbox.textContent = "0";
                    opreator = "divide";
                    break
                case "x":
                    num1 = textbox.textContent;
                    textbox.textContent = "0";
                    opreator = "multiply";
                    break
                case "+":
                    num1 = textbox.textContent;
                    textbox.textContent = "0";
                    opreator = "add";
                    break
                case "-":
                    num1 = textbox.textContent;
                    textbox.textContent = "0";
                    opreator = "subtraction";
                    break
                case "=":
                    num2 = textbox.textContent;
                    switch(opreator) {
                        case "add":
                            equals = Number(num1) + Number(num2)
                            textbox.textContent = String(equals)
                            break
                        case "subtraction":
                            equals = Number(num1) - Number(num2)
                            textbox.textContent = String(equals)
                            break
                        case "multiply":
                            equals = Number(num1) * Number(num2)
                            textbox.textContent = String(equals)
                            break
                        case "divide":
                            equals = Number(num1) / Number(num2)
                            textbox.textContent = String(equals)
                            break
                            
                    }
            }
        })
    })
})