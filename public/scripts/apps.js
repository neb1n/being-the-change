const burger = document.querySelector(".burger");
const navList = document.querySelector("nav ul");

if (burger && navList) {
    burger.addEventListener("click", (event) => {
        event.preventDefault();
        navList.classList.toggle("showNav");
    });
}

const signupForm = document.getElementById("signup-form");

if (signupForm) {
  signupForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const data = {
      firstName: document.getElementById("firstName").value,
      lastName: document.getElementById("lastName").value,
      email: document.getElementById("email").value,
      comments: document.getElementById("comments").value
    };

    fetch("/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    })
      .then(function (response) {
        return response.json();
      })

      .then(function (result) {
        document.getElementById("form-message").textContent = result.message;
        if (result.success) {
          signupForm.reset();
        }
      })
      
      .catch(function () {
        document.getElementById("form-message").textContent =
          "Sorry, something went wrong. Please try again.";
      });
  });
}

// Home page
const sdgCards = document.getElementById("sdg-cards");

if (sdgCards) {
  fetch("/sdgs")
    .then((response) => response.json())
    .then((sdgs) => {
      sdgCards.innerHTML = sdgs.map((sdg) => `
        <article class="card">
          <img src="${sdg.image}">
          <h3>${sdg.name}</h3>
          <p>${sdg.summary}</p>
        </article>
      `).join("");
    });
}

// Missions page
const missionCards = document.getElementById("mission-cards");

if (missionCards) {
  fetch("/sdgs")
    .then((response) => response.json())
    .then((sdgs) => {
      missionCards.innerHTML = sdgs.map((sdg) => `
        <article class="mission-card">
          <img src="${sdg.image2}">
          <h2>${sdg.mission}</h2>
          <p>${sdg.summary}</p>
          <h3>What you can do</h3>
          <ul>${sdg.actions.map((action) => `<li>${action}</li>`).join("")}</ul>
          <h3>Key facts</h3>
          ${sdg.details.map((detail) => `<p>${detail}</p>`).join("")}
          <h3>Sources</h3>
          <ul>${sdg.sources.map((source) => `<li><a href="${source.url}">${source.title}</a></li>`).join("")}</ul>
        </article>
      `).join("");
    });
}

const teamCards = document.getElementById("team-cards");

if (teamCards) {
  fetch("/team")
    .then((response) => response.json())
    .then((team) => {
      teamCards.innerHTML = team.map((person) => `
        <article class="person">
          <p class="role">${person.role}</p>
          <h2>${person.name}</h2>
          <p>${person.bio}</p>
          <p class="responsibility">${person.responsibility}</p>
        </article>
      `).join("");
    });
}