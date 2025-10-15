const searchBtn = document.querySelector('.searchbtn')
const searchBox = document.querySelector('.searchbox')
const recipeContainer = document.querySelector('.recipe-container')

const fetchRecipes = async  (query) => {
    const data =  await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`)
    const Responce  = await  data.json();
    console.log(Responce);
}

searchBtn.addEventListener('click',(e) =>{
    e.preventDefault();
    const searchInput = searchBox.value.trim();
    fetchRecipes = (searchInput)
})

