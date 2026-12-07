window.addEventListener("load", function () {


    let auto = {
        "merk": "Nissan",
        "model": "Sylvia S14",
        "bouwjaar": 1993,
        "kleuren": ["rood", "zwart", "wit"]
    };

    document.querySelector("#box2").addEventListener("click", function () {
        document.querySelector('#box1').style.backgroundColor = 'fuchsia';
        document.querySelector("#box1").innerHTML =
            `<h3>${auto.merk} ${auto.model}</h3> 
             <p>Bouwjaar: ${auto.bouwjaar}</p>`;
    });

    document.querySelector("#box1").addEventListener("click", function () {
        document.querySelector('#box2').style.backgroundColor = 'fuchsia';
        let kleurenHTML = "";
        auto.kleuren.forEach(function (kleur) {
            kleurenHTML += `<li>${kleur}</li>`;
        });

        document.querySelector("#box2").innerHTML =
            `<h3>Kleuren beschikbaar</h3>
             <ul>${kleurenHTML}</ul>`;
    });

});