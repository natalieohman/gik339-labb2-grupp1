/* Uppgift 4 */
const checkbox = document.getElementById("divStyle");
const textfields = document.getElementsByClassName("textfield");
const button = document.querySelector("#button");
const ResponseField = document.getElementsByTagName("div")[0];

/*console.log(checkbox);
console.log(textfields);
console.log(button);
console.log(ResponseField);*/

/* Uppgift 5 */
function handleInput(e) {
    console.log(e.target);
    const inputId = e.target.id;

    if (inputId === "content") {
        ResponseField.textContent = e.target.value;
    }
}

/* Uppgift 6 */
checkbox.addEventListener("change", function() {
    const color = textfields[0].value;
    ResponseField.style.backgroundColor = color;
});

textfields[0].addEventListener("input", handleInput);
textfields[1].addEventListener("input", handleInput);

button.addEventListener("click", function() {
    ResponseField.remove();
});