function CreateOptions(id){
    let element = document.getElementById(id)
    let textOptions = document.createElement("div")
    textOptions.style.height = element.style.height
    textOptions.style.width = '200px'
    textOptions.style.display = 'flex'
    textOptions.style.flexDirection = 'column'
    for(let i=0;i<4;i++){
        let newbutton = document.createElement("button")
        newbutton.textContent = "Dialogue Option " + i
        textOptions.appendChild(newbutton)
    }
    document.body.appendChild(element)
    element.after(textOptions)
}