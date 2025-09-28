/* 
[X] saber quando o foi clicado
[X] pegar o texto dentro do input
[X] colocar esse texto na tela
[] deleta a tarefa 
*/




function adicionaTarefa(){
    let valorDoInput = document.querySelector("input").value

    let li = document.createElement("li")
    li.innerHTML = valorDoInput + '<span onclick="deletaTarefa(this)">❌</span>'

    document.querySelector("ul").appendChild(li)

 document.querySelector("input").value = ''

}
function deletaTarefa(li){
    li.parentElement.remove()
}