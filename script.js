// document.getElementById("count-el").innerText = 5

let countEl = document.getElementById("count-el")
let count = 0

function increment() {
    count += 1
    countEl.innerText = count
}

function save() {
    let countStr = document.getElementById("save-el")
    countStr.textContent += count + " - "
    count = 0
    countEl.textContent = 0
}


