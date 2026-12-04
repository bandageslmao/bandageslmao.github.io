function CreateOptions(id){
    let element = document.getElementById(id)
    if (!document.getElementById("InteractionChoices")){
        let textOptions = document.createElement("div")
        textOptions.id = "InteractionChoices"
        textOptions.style.padding = "0px"
        textOptions.style.height = element.style.height
        textOptions.style.width = '200px'
        textOptions.style.display = 'inline-flex'
        textOptions.style.flexDirection = 'column'
        for(let i=0;i<4;i++){
            let newbutton = document.createElement("button")
            newbutton.textContent = "Dialogue Option " + i
            textOptions.appendChild(newbutton)
        }
        document.body.appendChild(element)
        element.after(textOptions)
    }else{
        document.getElementById("InteractionChoices").remove()
    }
}