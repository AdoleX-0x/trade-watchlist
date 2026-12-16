const inputPair = document.getElementById("inputPair");
const inputOrder = document.getElementById("inputOrder");
const button = document.getElementById("addButton");
const list = document.getElementById("list");

function addTrade(){
    if (inputPair.value === "") {
        console.log("Please enter a Pair");
    } else {
        const item = document.createElement("li");
        item.textContent = `${inputPair.value} - ${inputOrder.value}`;
        list.appendChild(item);
        inputOrder.value = "";
        inputPair.value = "";
    }
}
button.addEventListener("click", addTrade);