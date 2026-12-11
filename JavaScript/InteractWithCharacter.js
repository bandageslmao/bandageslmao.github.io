import BInteractions from "../CharacterData/BandagesLmao/Interactions.json" with { type: "json" }

function CreateOptions(){
	let ints = BInteractions
	let newflex = document.createElement("div")
	newflex.style.width = "150px"
	newflex.style.height = "300px"
	newflex.style.display = "inline-flex"
	newflex.style.flexDirection = "column"
	for(let i=0;i<ints.length;i++){
		let newelement = document.createElement("button")
		newelement.textContent = ints[i].Say
		newflex.appendChild(newelement)
		newelement.addEventListener("click", (event) => {
			if (0 < ints[i].RepRequired){
				document.getElementById("RespondP").textContent = ints[i].Response2
			}else{
				document.getElementById("RespondP").textContent = ints[i].Response1
			}
			newflex.remove()
		})
	}
	document.body.appendChild(newflex)
}
window.CreateOptions = CreateOptions
