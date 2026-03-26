
console.log("client.js loaded.");

window.onload = function() {
    loadHtmlSnippet();
    loadJsonData();
};

function loadHtmlSnippet() {
    fetch('/ajax-html')
        .then(response => response.text())
        .then(html => {
            document.getElementById('html-destination').innerHTML = html;
        });
}

function loadJsonData() {
    fetch('/ajax-json')
        .then(response => response.json())
        .then(data => {
            let container = document.getElementById('json-destination');
            let list = '<ul>';
            data.forEach(item => {
                list += `<li>${item.name} (${item.year}) - Box Office: ${item.boxOffice}, Score: ${item.rtScore}, Dir: ${item.director}</li>`;
            });
            list += '</ul>';
            container.innerHTML = list;
        });
}