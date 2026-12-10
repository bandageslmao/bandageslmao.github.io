let Dialogue = null

async function GetDialogue() {
    let request = await fetch("./Dialogue.json")
    let response = await request.json()
    Dialogue = response
}

GetDialogue()

function CreateDialogueBox(id=null){
    let newp = document.createElement("p")
    newp.textContent = Dialogue[1]
    document.body.appendChild(newp)
}