// Get Cat Image
function getCat() {
    fetch("https://api.thecatapi.com/v1/images/search")
        .then(response => response.json())
        .then(data => {
            document.getElementById("animalImage").src = data[0].url;
        })
        .catch(error => console.log("Error fetching cat image:", error));
}

// Get Dog Image
function getDog() {
    fetch("https://dog.ceo/api/breeds/image/random")
        .then(response => response.json())
        .then(data => {
            document.getElementById("animalImage").src = data.message;
        })
        .catch(error => console.log("Error fetching dog image:", error));
}
