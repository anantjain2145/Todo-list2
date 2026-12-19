let input = document.getElementById("input");
let btn = document.getElementById("btn");
let olist = document.getElementById("olist");

btn.addEventListener("click", function () {
    if (input.value.trim() === "") return;

    let li = document.createElement("li");
    li.textContent = input.value;

    li.addEventListener("click", function () {
        li.remove();
    });

    olist.appendChild(li);
    input.value = "";
});
