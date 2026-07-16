let display = document.getElementById("display")
let btns = document.querySelectorAll("button")
let clearBtn = document.querySelector("#keys :last-child")
let equalSign = document.querySelector(".equal-sign")

let hasError = false

btns.forEach(function (btn) {
    btn.onclick = function () {
        let input = btn.textContent
        if (hasError) {return;}
        display.value += input
    }
})
clearBtn.onclick = function () {
    display.value = ""
    hasError = false
}
equalSign.onclick = function () {
    try {
        display.value = eval(display.value)
    } 
    catch {
        display.value = "Error"
        hasError = true 
    }
}