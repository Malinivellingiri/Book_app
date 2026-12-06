// seleting pop box , pop overlay button
var popoverlay = document.querySelector(".popoverlay")
var popbox = document.querySelector(".popbox")
var addbtnpopup = document.getElementById("addbtnpopup")


addbtnpopup.addEventListener("click", function(){
 popoverlay.style.display ="block";
 popbox.style.display="block";
})

// selecting cancel button
var cancelbook = document.getElementById("cancelbook")
cancelbook.addEventListener("click",function(event){
   event.preventDefault();
   popoverlay.style.display="none"
   popbox.style.display="none"
})

// selecting container, add book button, book title, author, description
var container = document.querySelector(".container")
var addbook = document.getElementById("addbook")
var booktitle = document.getElementById("booktitle")
var authorname = document.getElementById("authorname")
var bookdescription = document.getElementById("bookdescription")

addbook.addEventListener("click",function(event){
    event.preventDefault();
    var div = document.createElement("div")
    div.setAttribute("class","bookcontainer")
    div.innerHTML=`<h2>${booktitle.value}</h2>
             <h4>${authorname.value}</h4>
             <p>${bookdescription.value}</p>
             <button onclick="deleteBook(event)">Delete</button>`
    container.append(div)
    popoverlay.style.display="none"
    popbox.style.display="none"
})

function deleteBook(event){
    event.target.parentElement.remove()
}