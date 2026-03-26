
console.log("client.js loaded.");

//ajax get request
function getData() {
    fetch('/data')   // calls your backend
        .then(response => response.json())
        .then(data => {
            document.getElementById('output').innerHTML =
                data.message + "<br>Time: " + data.time;
        })
        .catch(error => {
            console.error('Error:', error);
        });
}