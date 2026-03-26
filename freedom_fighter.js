let images = document.querySelectorAll("#pics img");
let favourites = document.getElementById("favorites");
let actions = document.getElementById("actions");


let count = 0;
let total = images.length;


// LOOP THROUGH IMAGES
images.forEach(function(img, index) {

    // Tooltip when hovering over images
    img.title = img.alt;

    //When an image is clicked
    img.onclick = function () {

        // Prevent clicking again
        if (img.className === "selected") return;

        // Move to favourites
        favourites.appendChild(img);

        // Highlight
        img.style.border = "3px solid green";
        img.className = "selected";

        count++;

        // Action log
        actions.innerHTML += "<li>Moved " + img.src + " to favorites</li>";

        // Message
        alert( "Image " + (index+1) + 
            " selected as favorite number " + count);

        // When all images are selected
        if (count === total) {
            alert( "All images have been selected!");
        }
    };
});


// When you click on a image in the favourites
favourites.onclick = function (event) {
    console.log(event.target);

    if (event.target.tagName === "IMG") {

        let img = event.target;

        // Remove highlight
        img.style.border = "";
        img.className = "";

        // Move back to main area (end)
        document.getElementById("pics").appendChild(img);

        count--;

        actions.innerHTML += "<li>Reverted " + img.src + "</li>";
    }
};