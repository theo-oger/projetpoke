let names = [ 
"bulbizarre", 
"herbizarre", 
"florizarre", 
"salameche", 
"reptincel", 
"dracaufeu", 
"carapuce", 
"carabaffe", 
"tortank", 
"chenipan", 
"chrysacier", 
"papilusion", 
"aspicot", 
"coconfort", 
"dardargnan", 
"roucool", 
"roucoups", 
"roucarnage", 
"rattata", 
"rattatac", 
"piafabec", 
"rapasdepic", 
"abo", 
"arbok", 
"pikachu", 
"raichu", 
"sabelette", 
"sablaireau", 
"nidoranf", 
"nidorina", 
"nidoqueen", 
"nidoranm", 
"nidorino", 
"nidoking", 
"melofee", 
"melodelfe", 
"goupix", 
"feunard", 
"rondoudou", 
"grodoudou", 
"nosferapti", 
"nosferalto", 
"mystherbe", 
"ortide", 
"rafflesia", 
"paras", 
"parasect", 
"mimitoss", 
"aeromite", 
"taupiqueur", 
"triopikeur", 
"miaouss", 
"persian", 
"psykokwak", 
"akwakwak", 
"ferosinge", 
"colossinge", 
"caninos", 
"arcanin", 
"ptitard", 
"têtarte", 
"tartard", 
"abra", 
"kadabra", 
"alakazam", 
"machoc", 
"machopeur", 
"mackogneur", 
"chetiflor", 
"boustiflor", 
"empiflor", 
"tentacool", 
"tentacruel", 
"roche", 
"gravalanch", 
"grolem", 
"ponyta", 
"galopa", 
"ramoloss", 
"flagadoss", 
"magneti", 
"magneton", 
"canarticho", 
"doduo", 
"dodrio", 
"otaria", 
"lamantine", 
"tadmorv", 
"grotadmorv", 
"kokiyas", 
"crustabri", 
"fantominus", 
"spectrum", 
"ectoplasma", 
"onix", 
"soporifik", 
"hypnomade", 
"krabby", 
"krabboss", 
"voltorbe", 
"electrode", 
"noeunoeuf", 
"noadkoko", 
"osselait", 
"ossatueur", 
"kicklee", 
"tygnon", 
"excelangue", 
"smogo", 
"smogogo", 
"rhinocorne", 
"rhinoféros", 
"leveinard", 
"saquedeneu", 
"kangourex", 
"hypotrempe", 
"hypocéan", 
"poissirène", 
"poissoroy", 
"stari", 
"staross", 
"m_mime", 
"insecateur", 
"lippoutou", 
"elektek", 
"magmar", 
"scarabrute", 
"tauros", 
"magicarp", 
"leviator", 
"lokhlass", 
"metamorph", 
"evoli", 
"aquali", 
"voltali", 
"pyroli", 
"porygon", 
"amonita", 
"amonistar", 
"kabuto", 
"kabutops", 
"ptéra", 
"ronflex", 
"articodin", 
"electhor", 
"sulfura", 
"minidraco", 
"draco", 
"dracolosse", 
"mewtwo", 
"mew"

];
let sortedNames = names.sort();
let input = document.getElementById("input");

input.addEventListener("keyup", (e) => {
    removeElements();
    for (let i of sortedNames) {
        if (
            i.toLowerCase().startsWith(input.value.toLowerCase()) &&
            input.value != ""
        ) {
            let listItem = document.createElement("li");
            listItem.classList.add("list-group-item", "list-items");
            listItem.style.cursor = "pointer";
            listItem.setAttribute("onclick", "redirectToPage('" + i + "')");

            listItem.style.backgroundColor = "#f8f9fa"; // Couleur de fond pour la liste
            listItem.style.color = "#343a40"; // Couleur de texte

            listItem.onmouseover = function() {
                this.style.backgroundColor = "#007bff"; // Couleur de fond au survol
                this.style.color = "white"; // Couleur de texte au survol
            };
            listItem.onmouseout = function() {
                this.style.backgroundColor = "#f8f9fa";
                this.style.color = "#343a40";
            };

            let word = "<b>" + i.substr(0, input.value.length) + "</b>";
            word += i.substr(input.value.length);
            listItem.innerHTML = word;
            document.querySelector(".list").appendChild(listItem);
        }
    }
});

function redirectToPage(value) {
    // Rediriger l'utilisateur vers différentes pages en fonction de la suggestion sélectionnée
    if (value.toLowerCase() === "bulbizarre") {
        window.location.href = "https://www.pokepedia.fr/Bulbizarre";
    }
    else if (value.toLowerCase() === "herbizarre") {
        window.location.href = "https://www.pokepedia.fr/Herbizarre";
    }
    else if (value.toLowerCase() === "florizarre") {
        window.location.href = "https://www.pokepedia.fr/Florizarre";
    }
    else if (value.toLowerCase() === "salameche") {
        window.location.href = "https://www.pokepedia.fr/Salam%C3%A8che";
    }
    else if (value.toLowerCase() === "reptincel") {
        window.location.href = "https://www.pokepedia.fr/Reptincel";
    }
    else if (value.toLowerCase() === "dracaufeu") {
        window.location.href = "https://www.pokepedia.fr/Dracaufeu";
    }
    else if (value.toLowerCase() === "carapuce") {
        window.location.href = "https://www.pokepedia.fr/Carapuce";
    }
    else if (value.toLowerCase() === "carabaffe") {
        window.location.href = "https://www.pokepedia.fr/Carabaffe";
    }
    else if (value.toLowerCase() === "tortank") {
        window.location.href = "https://www.pokepedia.fr/Tortank";
    }
    else if (value.toLowerCase() === "chenipan") {
        window.location.href = "https://www.pokepedia.fr/Chenipan";
    }
    else if (value.toLowerCase() === "chrysacier") {
        window.location.href = "https://www.pokepedia.fr/Chrysacier";
    }
    else if (value.toLowerCase() === "papilusion") {
        window.location.href = "https://www.pokepedia.fr/Papilusion";
    }
    else if (value.toLowerCase() === "aspicot") {
        window.location.href = "https://www.pokepedia.fr/Aspicot";
    }
    else if (value.toLowerCase() === "https://www.pokepedia.fr/Coconfort") {
        window.location.href = "/mho/public/pokemon/14";
    }
    else if (value.toLowerCase() === "dardargnan") {
        window.location.href = "https://www.pokepedia.fr/Dardargnan";
    }
    else if (value.toLowerCase() === "roucool") {
        window.location.href = "https://www.pokepedia.fr/Roucool";
    }
    else if (value.toLowerCase() === "roucoups") {
        window.location.href = "https://www.pokepedia.fr/Roucoups";
    }
    else if (value.toLowerCase() === "roucarnage") {
        window.location.href = "https://www.pokepedia.fr/Roucarnage";
    }
    else if (value.toLowerCase() === "rattata") {
        window.location.href = "https://www.pokepedia.fr/Rattata";
    }
    else if (value.toLowerCase() === "rattatac") {
        window.location.href = "https://www.pokepedia.fr/Rattatac";
    }
    else if (value.toLowerCase() === "piafabec") {
        window.location.href = "https://www.pokepedia.fr/Piafabec";
    }
    else if (value.toLowerCase() === "rapasdepic") {
        window.location.href = "https://www.pokepedia.fr/Rapasdepic";
    }
    else if (value.toLowerCase() === "abo") {
        window.location.href = "https://www.pokepedia.fr/Abo";
    }
    else if (value.toLowerCase() === "arbok") {
        window.location.href = "https://www.pokepedia.fr/Arbok";
    }
    else if (value.toLowerCase() === "pikachu") {
        window.location.href = "https://www.pokepedia.fr/Pikachu";
    }
    else if (value.toLowerCase() === "raichu") {
        window.location.href = "https://www.pokepedia.fr/Raichu";
    }
    else if (value.toLowerCase() === "sabelette") {
        window.location.href = "https://www.pokepedia.fr/Sabelette";
    }
    else if (value.toLowerCase() === "sablaireau") {
        window.location.href = "https://www.pokepedia.fr/Sablaireau";
    }
    else if (value.toLowerCase() === "nidoranf") {
        window.location.href = "https://www.pokepedia.fr/Nidoran%E2%99%80";
    }
    else if (value.toLowerCase() === "nidorina") {
        window.location.href = "https://www.pokepedia.fr/Nidorina";
    }
    else if (value.toLowerCase() === "nidoqueen") {
        window.location.href = "https://www.pokepedia.fr/Nidoqueen";
    }
    else if (value.toLowerCase() === "nidoranm") {
        window.location.href = "https://www.pokepedia.fr/Nidoran%E2%99%82";
    }
    else if (value.toLowerCase() === "nidorino") {
        window.location.href = "https://www.pokepedia.fr/Nidorino";
    }
    else if (value.toLowerCase() === "nidoking") {
        window.location.href = "https://www.pokepedia.fr/Nidoking";
    }
    else if (value.toLowerCase() === "melofee") {
        window.location.href = "https://www.pokepedia.fr/M%C3%A9lof%C3%A9e";
    }
    else if (value.toLowerCase() === "melodelfe") {
        window.location.href = "https://www.pokepedia.fr/M%C3%A9lodelfe";
    }
    else if (value.toLowerCase() === "goupix") {
        window.location.href = "https://www.pokepedia.fr/Goupix";
    }
    else if (value.toLowerCase() === "feunard") {
        window.location.href = "https://www.pokepedia.fr/Feunard";
    }
    else if (value.toLowerCase() === "rondoudou") {
        window.location.href = "https://www.pokepedia.fr/Rondoudou";
    }
    else if (value.toLowerCase() === "grodoudou") {
        window.location.href = "https://www.pokepedia.fr/Grodoudou";
    }
    else if (value.toLowerCase() === "nosferapti") {
        window.location.href = "https://www.pokepedia.fr/Nosferapti";
    }
    else if (value.toLowerCase() === "nosferalto") {
        window.location.href = "https://www.pokepedia.fr/Nosferalto";
    }
    else if (value.toLowerCase() === "mystherbe") {
        window.location.href = "https://www.pokepedia.fr/Mystherbe";
    }
    else if (value.toLowerCase() === "ortide") {
        window.location.href = "https://www.pokepedia.fr/Ortide";
    }
    else if (value.toLowerCase() === "rafflesia") {
        window.location.href = "https://www.pokepedia.fr/Rafflesia";
    }
    else if (value.toLowerCase() === "paras") {
        window.location.href = "https://www.pokepedia.fr/Paras";
    }
    else if (value.toLowerCase() === "parasect") {
        window.location.href = "https://www.pokepedia.fr/Parasect";
    }
    else if (value.toLowerCase() === "mimitoss") {
        window.location.href = "https://www.pokepedia.fr/Mimitoss";
    }
    else if (value.toLowerCase() === "aeromite") {
        window.location.href = "https://www.pokepedia.fr/A%C3%A9romite";
    }
    else if (value.toLowerCase() === "taupiqueur") {
        window.location.href = "https://www.pokepedia.fr/Taupiqueur";
    }
    else if (value.toLowerCase() === "triopikeur") {
        window.location.href = "https://www.pokepedia.fr/Triopikeur";
    }
    else if (value.toLowerCase() === "miaouss") {
        window.location.href = "https://www.pokepedia.fr/Miaouss";
    }
    else if (value.toLowerCase() === "persian") {
        window.location.href = "https://www.pokepedia.fr/Persian";
    }
    else if (value.toLowerCase() === "psykokwak") {
        window.location.href = "https://www.pokepedia.fr/Psykokwak";
    }
    else if (value.toLowerCase() === "akwakwak") {
        window.location.href = "https://www.pokepedia.fr/Akwakwak";
    }
    else if (value.toLowerCase() === "ferosinge") {
        window.location.href = "https://www.pokepedia.fr/F%C3%A9rosinge";
    }
    else if (value.toLowerCase() === "colossinge") {
        window.location.href = "https://www.pokepedia.fr/Colossinge";
    }
    else if (value.toLowerCase() === "caninos") {
        window.location.href = "https://www.pokepedia.fr/Caninos";
    }
    else if (value.toLowerCase() === "arcanin") {
        window.location.href = "https://www.pokepedia.fr/Arcanin";
    }
    else if (value.toLowerCase() === "ptitard") {
        window.location.href = "https://www.pokepedia.fr/Ptitard";
    }
    else if (value.toLowerCase() === "têtarte") {
        window.location.href = "https://www.pokepedia.fr/T%C3%AAtarte";
    }
    else if (value.toLowerCase() === "tartard") {
        window.location.href = "https://www.pokepedia.fr/Tartard";
    }
    else if (value.toLowerCase() === "abra") {
        window.location.href = "https://www.pokepedia.fr/Abra";
    }
    else if (value.toLowerCase() === "kadabra") {
        window.location.href = "https://www.pokepedia.fr/Kadabra";
    }
    else if (value.toLowerCase() === "alakazam") {
        window.location.href = "https://www.pokepedia.fr/Alakazam";
    }
    else if (value.toLowerCase() === "machoc") {
        window.location.href = "https://www.pokepedia.fr/Machoc";
    }
    else if (value.toLowerCase() === "machopeur") {
        window.location.href = "https://www.pokepedia.fr/Machopeur";
    }
    else if (value.toLowerCase() === "mackogneur") {
        window.location.href = "https://www.pokepedia.fr/Mackogneur";
    }
    else if (value.toLowerCase() === "chétiflor") {
        window.location.href = "https://www.pokepedia.fr/Ch%C3%A9tiflor";
    }
    else if (value.toLowerCase() === "boustiflor") {
        window.location.href = "https://www.pokepedia.fr/Boustiflor";
    }
    else if (value.toLowerCase() === "empiflor") {
        window.location.href = "https://www.pokepedia.fr/Empiflor";
    }
    else if (value.toLowerCase() === "tentacool") {
        window.location.href = "https://www.pokepedia.fr/Tentacool";
    }
    else if (value.toLowerCase() === "tentacruel") {
        window.location.href = "https://www.pokepedia.fr/Tentacruel";
    }
    else if (value.toLowerCase() === "racaillou") {
        window.location.href = "https://www.pokepedia.fr/Racaillou";
    }
    else if (value.toLowerCase() === "gravalanch") {
        window.location.href = "https://www.pokepedia.fr/Gravalanch";
    }
    else if (value.toLowerCase() === "grolem") {
        window.location.href = "https://www.pokepedia.fr/Grolem";
    }
    else if (value.toLowerCase() === "ponyta") {
        window.location.href = "https://www.pokepedia.fr/Ponyta";
    }
    else if (value.toLowerCase() === "galopa") {
        window.location.href = "https://www.pokepedia.fr/Galopa";
    }
    else if (value.toLowerCase() === "ramoloss") {
        window.location.href = "https://www.pokepedia.fr/Ramoloss";
    }
    else if (value.toLowerCase() === "flagadoss") {
        window.location.href = "https://www.pokepedia.fr/Flagadoss";
    }
    else if (value.toLowerCase() === "magnéti") {
        window.location.href = "https://www.pokepedia.fr/magn%C3%A9ti";
    }
    else if (value.toLowerCase() === "magnéton") {
        window.location.href = "https://www.pokepedia.fr/Magn%C3%A9ton";
    }
    else if (value.toLowerCase() === "canarticho") {
        window.location.href = "https://www.pokepedia.fr/Canarticho";
    }
    else if (value.toLowerCase() === "doduo") {
        window.location.href = "https://www.pokepedia.fr/Doduo";
    }
    else if (value.toLowerCase() === "dodrio") {
        window.location.href = "https://www.pokepedia.fr/Dodrio";
    }
    else if (value.toLowerCase() === "otaria") {
        window.location.href = "https://www.pokepedia.fr/Otaria";
    }
    else if (value.toLowerCase() === "lamantine") {
        window.location.href = "https://www.pokepedia.fr/Lamantine";
    }
    else if (value.toLowerCase() === "tadmorv") {
        window.location.href = "https://www.pokepedia.fr/Tadmorv";
    }
    else if (value.toLowerCase() === "grotadmorv") {
        window.location.href = "https://www.pokepedia.fr/Grotadmorv";
    }
    else if (value.toLowerCase() === "kokiyas") {
        window.location.href = "https://www.pokepedia.fr/Kokiyas";
    }
    else if (value.toLowerCase() === "crustabri") {
        window.location.href = "https://www.pokepedia.fr/Crustabri";
    }
    else if (value.toLowerCase() === "fantominus") {
        window.location.href = "https://www.pokepedia.fr/Fantominus";
    }
    else if (value.toLowerCase() === "spectrum") {
        window.location.href = "https://www.pokepedia.fr/Spectrum";
    }
    else if (value.toLowerCase() === "ectoplasma") {
        window.location.href = "https://www.pokepedia.fr/Ectoplasma";
    }
    else if (value.toLowerCase() === "onix") {
        window.location.href = "https://www.pokepedia.fr/Onix";
    }
    else if (value.toLowerCase() === "soporifik") {
        window.location.href = "https://www.pokepedia.fr/Soporifik";
    }
    else if (value.toLowerCase() === "hypnomade") {
        window.location.href = "https://www.pokepedia.fr/Hypnomade";
    }
    else if (value.toLowerCase() === "krabby") {
        window.location.href = "https://www.pokepedia.fr/Krabby";
    }
    else if (value.toLowerCase() === "krabboss") {
        window.location.href = "https://www.pokepedia.fr/Krabboss";
    }
    else if (value.toLowerCase() === "voltorbe") {
        window.location.href = "https://www.pokepedia.fr/Voltorbe";
    }
    else if (value.toLowerCase() === "electrode") {
        window.location.href = "https://www.pokepedia.fr/%C3%89lectrode";
    }
    else if (value.toLowerCase() === "noeunoeuf") {
        window.location.href = "https://www.pokepedia.fr/Noeunoeuf";
    }
    else if (value.toLowerCase() === "noadkoko") {
        window.location.href = "https://www.pokepedia.fr/Noadkoko";
    }
    else if (value.toLowerCase() === "osselait") {
        window.location.href = "https://www.pokepedia.fr/Osselait";
    }
    else if (value.toLowerCase() === "ossatueur") {
        window.location.href = "https://www.pokepedia.fr/Ossatueur";
    }
    else if (value.toLowerCase() === "kicklee") {
        window.location.href = "https://www.pokepedia.fr/Kicklee";
    }
    else if (value.toLowerCase() === "tygnon") {
        window.location.href = "https://www.pokepedia.fr/Tygnon";
    }
    else if (value.toLowerCase() === "excelangue") {
        window.location.href = "https://www.pokepedia.fr/Excelangue";
    }
    else if (value.toLowerCase() === "smogo") {
        window.location.href = "https://www.pokepedia.fr/Smogo";
    }
    else if (value.toLowerCase() === "smogogo") {
        window.location.href = "https://www.pokepedia.fr/Smogogo";
    }
    else if (value.toLowerCase() === "rhinocorne") {
        window.location.href = "https://www.pokepedia.fr/Rhinocorne";
    }
    else if (value.toLowerCase() === "rhinoféros") {
        window.location.href = "https://www.pokepedia.fr/Rhinof%C3%A9ros";
    }
    else if (value.toLowerCase() === "leveinard") {
        window.location.href = "https://www.pokepedia.fr/Leveinard";
    }
    else if (value.toLowerCase() === "saquedeneu") {
        window.location.href = "https://www.pokepedia.fr/Saquedeneu";
    }
    else if (value.toLowerCase() === "kangourex") {
        window.location.href = "https://www.pokepedia.fr/Kangourex";
    }
    else if (value.toLowerCase() === "hypotrempe") {
        window.location.href = "https://www.pokepedia.fr/Hypotrempe";
    }
    else if (value.toLowerCase() === "hypocéan") {
        window.location.href = "https://www.pokepedia.fr/Hypoc%C3%A9an";
    }
    else if (value.toLowerCase() === "poissirène") {
        window.location.href = "https://www.pokepedia.fr/Poissir%C3%A8ne";
    }
    else if (value.toLowerCase() === "poissoroy") {
        window.location.href = "https://www.pokepedia.fr/Poissoroy";
    }
    else if (value.toLowerCase() === "stari") {
        window.location.href = "https://www.pokepedia.fr/Stari";
    }
    else if (value.toLowerCase() === "staross") {
        window.location.href = "https://www.pokepedia.fr/Staross";
    }
    else if (value.toLowerCase() === "m. mime") {
        window.location.href = "https://www.pokepedia.fr/M._Mime";
    }
    else if (value.toLowerCase() === "insecateur") {
        window.location.href = "https://www.pokepedia.fr/Ins%C3%A9cateur";
    }
    else if (value.toLowerCase() === "lippoutou") {
        window.location.href = "https://www.pokepedia.fr/Lippoutou";
    }
    else if (value.toLowerCase() === "élektek") {
        window.location.href = "https://www.pokepedia.fr/%C3%89lektek";
    }
    else if (value.toLowerCase() === "magmar") {
        window.location.href = "https://www.pokepedia.fr/Magmar";
    }
    else if (value.toLowerCase() === "scarabrute") {
        window.location.href = "https://www.pokepedia.fr/Scarabrute";
    }
    else if (value.toLowerCase() === "tauros") {
        window.location.href = "https://www.pokepedia.fr/Tauros";
    }
    else if (value.toLowerCase() === "magicarpe") {
        window.location.href = "https://www.pokepedia.fr/Magicarpe";
    }
    else if (value.toLowerCase() === "leviator") {
        window.location.href = "https://www.pokepedia.fr/L%C3%A9viator";
    }
    else if (value.toLowerCase() === "lokhlass") {
        window.location.href = "https://www.pokepedia.fr/Lokhlass";
    }
    else if (value.toLowerCase() === "metamorph") {
        window.location.href = "https://www.pokepedia.fr/M%C3%A9tamorph";
    }
    else if (value.toLowerCase() === "évoli") {
        window.location.href = "https://www.pokepedia.fr/%C3%89voli";
    }
    else if (value.toLowerCase() === "aquali") {
        window.location.href = "https://www.pokepedia.fr/Aquali";
    }
    else if (value.toLowerCase() === "voltali") {
        window.location.href = "https://www.pokepedia.fr/Voltali";
    }
    else if (value.toLowerCase() === "pyroli") {
        window.location.href = "https://www.pokepedia.fr/Pyroli";
    }
    else if (value.toLowerCase() === "porygon") {
        window.location.href = "https://www.pokepedia.fr/Porygon";
    }
    else if (value.toLowerCase() === "amonita") {
        window.location.href = "https://www.pokepedia.fr/Amonita";
    }
    else if (value.toLowerCase() === "amonistar") {
        window.location.href = "https://www.pokepedia.fr/Amonistar";
    }
    else if (value.toLowerCase() === "kabuto") {
        window.location.href = "https://www.pokepedia.fr/Kabuto";
    }
    else if (value.toLowerCase() === "kabutops") {
        window.location.href = "https://www.pokepedia.fr/Kabutops";
    }
    else if (value.toLowerCase() === "ptéra") {
        window.location.href = "https://www.pokepedia.fr/Pt%C3%A9ra";
    }
    else if (value.toLowerCase() === "ronflex") {
        window.location.href = "https://www.pokepedia.fr/Ronflex";
    }
    else if (value.toLowerCase() === "artikodin") {
        window.location.href = "https://www.pokepedia.fr/Artikodin";
    }
    else if (value.toLowerCase() === "électhor") {
        window.location.href = "https://www.pokepedia.fr/%C3%89lecthor";
    }
    else if (value.toLowerCase() === "sulfura") {
        window.location.href = "https://www.pokepedia.fr/Sulfura";
    }
    else if (value.toLowerCase() === "minidraco") {
        window.location.href = "https://www.pokepedia.fr/Minidraco";
    }
    else if (value.toLowerCase() === "draco") {
        window.location.href = "https://www.pokepedia.fr/Draco";
    }
    else if (value.toLowerCase() === "dracolosse") {
        window.location.href = "https://www.pokepedia.fr/Dracolosse";
    }
    else if (value.toLowerCase() === "mewtwo") {
        window.location.href = "https://www.pokepedia.fr/Mewtwo";
    }
    else if (value.toLowerCase() === "mew") {
        window.location.href = "https://www.pokepedia.fr/Mew";
    }

    removeElements();
}

function removeElements() {
    let items = document.querySelectorAll(".list-items");
    items.forEach((item) => {
        item.remove();
    });
}

input.addEventListener("keyup", (e) => {
    if (e.keyCode === 13) {
        let inputValue = input.value.trim();
        if (inputValue !== "") {
            redirectToPage(inputValue);
        }
    }
});