// alert("connected"); //not encouraged to write

//Example 1
document.getElementById("changeTextButton").addEventListener('click',function(){    //we dont use arrow function because it refers directly to the glkobal this
    let abc=document.getElementById("myParagraph")
    abc.textContent = "Changed !!"
    
})
//example 2
document.getElementById("highlightFirstCity").addEventListener('click',function (){
    let bac = document.getElementById("citiesList")
    bac.firstElementChild.classList.add("highlight");
})

//Example 3
document.getElementById("changeOrder").addEventListener('click',function () {
    let cab = document.getElementById("coffeeType")
    cab.textContent="Espresso"
    //you can also add style 
    cab.style.color="brown" 
    cab.style.padding="1rem"
})

//Example 4
document.getElementById("addNewItem").addEventListener("click",function(){
    // creating a new list
    let yzx = document.createElement("li")  //Creating a element of list
    yzx.textContent = "brocolli"
    // adding element to the list
    document.getElementById("shoppingList").appendChild(yzx);
})

//Example 5
document.getElementById("removeLastTask").addEventListener("click",function(){
    let a=document.getElementById("taskList")
    a.lastElementChild.remove();
})

//example 6
document.getElementById("clickMeButton").addEventListener("mouseover", function (){
    let t=document.getElementById("example-6")
    t.getElementsByTagName("h2")[0].style.color="brown" //It returns something called an HTMLCollection (basically a list/array-like collection of elements).
})

//example 7 Event delegation delegation is a technique in which you don’t add event listeners to multiple child elements individually, but instead assign a single event listener to a parent element.
document.getElementById("teaList").addEventListener('click',function(event){    //you can also take event as parameter.
    // console.log(event)
    if (event.target && event.target.matches('.teaItem')) {
        alert("yoohoooo!!")        
    }
})
//example 8
document.getElementById("feedbackForm").addEventListener('submit',function(event){
    event.preventDefault();
    let feedback = document.getElementById("feedbackInput").value;
    document.getElementById("feedbackDisplay").textContent=`feedback is ${feedback}`
    let a =document.getElementById("feedbackDisplay").style.color="brown"
    console.log(a);
    
})

//example 9
document.addEventListener("DOMContentLoaded",function(){
    document.getElementById("domStatus").textContent="DOM Fully loaded :)"
})
//example 10
document.getElementById("toggleHighlight").addEventListener('click',function(){
    let a = document.getElementById("descriptionText")
    a.classList.toggle("highlight")
})

