async function LoadInteractions(Character="BandagesLmao") {
    switch (Character){
        case "BandagesLmao":
            const response = await fetch("../CharacterData/"+Character+"Interactions.json")
            const Interactions = await response.json()
            return Interactions
    }
}

function CreateOptions(id,who){
    let element = document.getElementById(id)
    element.style.display = 'inline-block'
    let interactions = LoadInteractions(who)
    if (!document.getElementById("InteractionChoices")){
        let textOptions = document.createElement("div")
        textOptions.id = "InteractionChoices"
        textOptions.style.width = '200px'
        textOptions.style.display = 'inline-flex'
        textOptions.style.verticalAlign = 'top'
        textOptions.style.flexDirection = 'column'
        for(let i=0;i<interactions.length;i++){
            let newbutton = document.createElement("button")
            newbutton.textContent = interactions[i].response
            textOptions.appendChild(newbutton)
        }
        document.body.appendChild(textOptions)
        element.after(textOptions)
        textOptions.style.height = element.style.height
        response = document.createElement("p")
        response.id = "CharacterResponse"
        response.textContent = "waiting..."
        document.body.appendChild(response)
        textOptions.after(response)
    }else{
        document.getElementById("InteractionChoices").remove()
        document.getElementById("CharacterResponse").remove()
    }
}