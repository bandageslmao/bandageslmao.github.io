import BInteractions from "../CharacterData/BandagesLmao/Interactions.json" assert { type: json}

function CreateOptions(){
    let ints = BInteractions.json()
    ints.forEach(element => {
        let ok = document.createElement("button")
        ok.textContent = ints[element]
        document.body.appendChild(ok)
    });
}