const burger = document.querySelector(".burger");
const navList = document.querySelector("nav ul");

if (burger && navList) {
    burger.addEventListener("click", (event) => {
        event.preventDefault();
        navList.classList.toggle("showNav");
    });
}

const myForm = document.querySelector("form");
const myName = document.querySelector("#name");
const myEmail = document.querySelector("#email");
const confirmMessage = document.querySelector(".confirmMessage");

if (myForm && myName && myEmail && confirmMessage) {
    myForm.addEventListener("submit", (event) => {
        event.preventDefault();
        confirmMessage.textContent =
            `Hi ${myName.value}, your message has been received. We will contact you at ${myEmail.value}.`;
        myForm.reset();
    });
}
