// Document Object Model
//document.getElementById //to get ID 
//document.getElementsByClassName //to get classs name
//document.getElementsByTagName //to get tag name
//document.querySelector //to get specific attribute symbol
//document.querySelectorAll //to get specific name and specific attribute

// const learning1 = document.getElementById("name")
// const learning1 = document.getElementsByClassName("learning")
// const learning1 = document.getElementsByTagName("h1")
// const learning1 = document.querySelector("name")
// const learning1 = document.querySelectorAll("#name")

// const items = document.getElementById("items");
// items.innerHTML = "<li>I code JS</li> <li>I code JS</li> <li>I code JS</li> <li>I code JS</li> <li>I code JS</li>"
// items.style.color = "purple"
// console.log(items)

// ASSIGNMENT
// const button = document.getElementById("buttons");
// buttons.innerHTML = "<button>7</button> <button>8</button> <button>9</button> <br> <button>4</button> <button>5</button> <button>6</button> <br> <button>1</button> <button>2</button> <button>3</button> <br> <button>-</button> <button>0</button> <button>=</button>"
// button.style.cssText = 
// "color: orange;" +
// "background-color: aliceblue;" +
// "border: 1px solid blue;" +
// "font-size: 30px;" +
// "padding: 10px;" ;

// const hello = document.getElementById("hello");
// hello.style.color= "blue" 
// hello.style.fontSize= "5em"
// hello.style.textAlign= "center"
// hello.style.textShadow= "2px 2px red"

// const h1 = document.getElementById("h1")
// const container = document.getElementById("container")
// const btn = document.getElementById("btn")

// btn.addEventListener("click", ()  => {
//     // h1.textContent = "Hello JS";
//     const h1 = document.createElement("h1")
//     setInterval(()=>{
//         h1.classList.toggle("style")
//     },1000)
//     h1.textContent = "Hello JS"
//     container.append(h1)
// })

// btn.addEventsListener("click", () => {
//     h2.textContent = "Mr Femi";
//     const h2 = document.createElement("h2")
//     setInterval(()=>{
//         h2.classList.toggle("style")
//     },1000)
//     h2.textContent = "Mr.Femi"
//     CSSContainerRule.append(h2)
// })



// const person = {
//     name : "Jane",
//     age : 21 ,
//     gender : "female",
//     isMarried : true,
//     talk : ()=>{
//         const result = `welcome ${this.name} ${this.age} is ${this.gender} you are ${this.isMarried}`
        
//         console.log(result)
//     }}
// person.talk()

// btn.addEventsListener("click", (event)=> 
    // {
        // event.preventDefault()
        // console.log(event.target)
    // }
// )