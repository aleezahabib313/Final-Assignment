const form = document.getElementById("profileForm");
const preview = document.getElementById("preview");

const cardName = document.getElementById("cardName");
const cardTitle = document.getElementById("cardTitle");
const cardSkill = document.getElementById("cardSkill");

const downloadBtn = document.getElementById("downloadBtn");

form.addEventListener("submit", function(e){

    // Prevent page reload
    e.preventDefault();

    // Get input values
    const name = document.getElementById("name").value;
    const title = document.getElementById("title").value;
    const skill = document.getElementById("skill").value;

    // Update card
    cardName.textContent = name;
    cardTitle.textContent = title;
    cardSkill.textContent =  skill;

    // Show preview
    preview.classList.remove("hidden");

});

// Download PDF

downloadBtn.addEventListener("click", function(){

    window.print();

});