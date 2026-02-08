let btn = document.querySelector("button");
let ul = document.querySelector("ul");
let inp = document.querySelector("input");
btn.addEventListener("click", todo);

function todo() {
    let li = document.createElement("li");
    li.innerText = inp.value;
    let butdel = document.createElement("button");
    butdel.innerText = "delete";
    butdel.classList.add("delete");
    li.appendChild(butdel);
    ul.append(li);
    inp.value = "";
}

ul.addEventListener("click", function (event) {
    if (event.target.nodeName == "BUTTON") {
        let list = event.target.parentElement;
        list.remove();
    }
})