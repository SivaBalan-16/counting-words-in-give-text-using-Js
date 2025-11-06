var para = document.querySelector("#text-box")
var Ptag = document.createElement("p")


function result(){
var paraText = para.value
var paraSpace = paraText.split(' ')
let resultOfword = paraSpace.length
Ptag.innerText = resultOfword
document.querySelector(".Box").append(Ptag)

}