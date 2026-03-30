// Async fetch (to fetch data online)
// Asynchronous (heps code keep running while its fetching our API drom the server)
// Await (is the keyword that keeps our code waiting for the server result)
// Try and catch(is used to get a response back from our server if it was successful or not)

// const display = document.getElementById("display")

// async function getAPI() {
//     try{
//         const response = await fetch("https://dummyjson.com/products");
//         const data = await response.json();
//         console.log(data.products)
//         const result = data.products;

//         result.map(
//             (products)=>
//             (display.innerHTML+=`
//                 <div class = "display">
//                 <h1>${products.title}</h1>
//                 <p>${products.description}</p>
//                 <img src ="${products.thumbnail}"
//                 alt = "image"/>
//                 </div>`),
//         );
//     }catch (error){
//         console.log("something went wrong,error");
//     }
// }

// getAPI()

const recipes = document.getElementById("recipes");
async function getAPI() {
  try {
    const response = await fetch("https://dummyjson.com/recipes");
    const data = await response.json();
    console.log(data.recipes);
    const result = data.recipes;

    recipes.innerHTML += result.map(recipe => `
                <div class = "bg-purple-400 font-serif overflow-hidden">
                <div class = "w-full h-60 flex justify-center items-center overflow-hidden">
                <img src = "${recipe.image}" 
                alt = "image"/></div>

                <div class="p-4">
                <h1 class = "font-bold text-xl mb-2">${recipe.name}</h1>
                <p>${recipe.ingredients}</p>
                <h3>${recipe.mealType}</h3>
                <p><i style='font-size:14px;color:gold' class='fas'>&#xf521;</i> ${recipe.rating}</p>
                </div>
                
                </div>
        `).join("")
    
  } catch (error) {
    console.log("ooops,something went wrong");
  }
}

getAPI();


// const blogs = document.getElementById("blogs")
// async function getAPI() {
//     try{
//         const response = await fetch("https://dummyjson.com/posts");
//         const data = await response.json();
//         console.log(data.posts)
//         const result = data.posts;

//         result.map(
//             (posts)=>
//             blogs.innerHTML+=`
//                 <div class="post-container">
//         <div class="post-header">
//             <div>
//                 <p><i class='far'>&#xf2b9;</i></p>
//             </div>
//             <div>
//                 <h3>${posts.title}</h3>
//             </div>
//         </div>

//         <div class="post-body">${posts.body}</div>
//         <div class="post-footer">
//             <div>
//                 <p><i class="fas">&#xf004;</i>${posts.reactions.likes}</p>
//             </div>
//             <div>
//                 <p><i class="far">&#xf075;</i>${posts.tags[0]}</p>
//             </div>
//             <div>
//                 <p><i class="far">&#xf0f3;</i>${posts.views}</p>
//             </div>
//         </div>
//     </div>
//     `
//         );
//     }catch (error){
//         console.log("oops, something went wrong");
//     }
// }
// getAPI()
