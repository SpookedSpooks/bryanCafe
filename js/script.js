
document.addEventListener("DOMContentLoaded", () => {
    let yearEl = document.getElementById("year");
    if(yearEl){
        yearEl.innerText = "© " + new Date().getFullYear() + " Bryan’s Café";
    }
});


function submitForm(e){
    e.preventDefault();
    alert("Message sent!");
}


fetch("xml/menu.xml")
.then(res => res.text())
.then(data => {
    let parser = new DOMParser();
    let xml = parser.parseFromString(data, "text/xml");
    let items = xml.getElementsByTagName("item");

    let output = "";

    for(let i=0; i<items.length; i++){

        let name = items[i].getElementsByTagName("name")[0].textContent;
        let desc = items[i].getElementsByTagName("description")[0].textContent;
        let price = items[i].getElementsByTagName("price")[0].textContent;
        let image = items[i].getElementsByTagName("image")[0].textContent;

        output += `
        <div class="menu-item">
            <img src="‫images/${image}">
            <h3>${name}</h3>
            <p>${desc}</p>
            <p>$${price}</p>
        </div>
        `;
    }

    let menuDiv = document.getElementById("menu");
    if(menuDiv){
        menuDiv.innerHTML = output;
    }
});


fetch("xml/branches.xml")
.then(res => res.text())
.then(data => {
    let parser = new DOMParser();
    let xml = parser.parseFromString(data, "text/xml");
    let branches = xml.getElementsByTagName("branch");

    let output = "";

    for(let i=0; i<branches.length; i++){

        let name = branches[i].getElementsByTagName("name")[0].textContent;
        let address = branches[i].getElementsByTagName("address")[0].textContent;
        let phone = branches[i].getElementsByTagName("phone")[0].textContent;
        let hours = branches[i].getElementsByTagName("openingHours")[0].textContent;
        let map = branches[i].getElementsByTagName("mapLink")[0].textContent;

        output += `
        <div class="branch">
            <h3>${name}</h3>
            <p>${address}</p>
            <p>${phone}</p>
            <p>${hours}</p>
            <a href="${map}" target="_blank">View on Google Maps</a>
        </div>
        `;
    }

    let branchDiv = document.getElementById("branches");
    if(branchDiv){
        branchDiv.innerHTML = output;
    }
});