/* ==========================================
   DapurKita
   script.js
   Part 1
========================================== */

// ==========================================
// BASE URL API
// ==========================================

const BASE_URL =
"https://www.themealdb.com/api/json/v1/1/";

// ==========================================
// ELEMENT HTML
// ==========================================

const featuredRecipe =
document.getElementById("featuredRecipe");

const categoryList =
document.getElementById("categoryList");

const ingredientResult =
document.getElementById("ingredientResult");

const countryList =
document.getElementById("countryList");

const favoriteRecipe =
document.getElementById("favoriteRecipe");

const searchInput =
document.getElementById("searchInput");

const searchBtn =
document.getElementById("searchBtn");

const ingredientInput =
document.getElementById("ingredientInput");

const ingredientBtn =
document.getElementById("ingredientBtn");

const darkMode =
document.getElementById("darkMode");

const scrollTop =
document.getElementById("scrollTop");

const loadingScreen =
document.getElementById("loading-screen");

// ==========================================
// LOADING SCREEN
// ==========================================

window.addEventListener("load", () => {

    if (loadingScreen) {

        setTimeout(() => {

            loadingScreen.style.display = "none";

        }, 500);

    }

});

// ==========================================
// GET DATA API
// ==========================================

async function getData(url) {

    try {

        const response = await fetch(url);

        if (!response.ok) {

            throw new Error("API Error");

        }

        return await response.json();

    } catch (error) {

        console.error(error);

        Swal.fire({

            icon: "error",

            title: "Oops...",

            text: "Gagal mengambil data dari server."

        });

        return null;

    }

}

// ==========================================
// TEMPLATE CARD RESEP
// ==========================================

function createRecipeCard(meal) {

    return `

    <div class="col-lg-4 col-md-6 mb-4">

        <div class="card recipe-card h-100 shadow-sm">

            <img
                src="${meal.strMealThumb}"
                class="card-img-top"
                alt="${meal.strMeal}">

            <div class="card-body d-flex flex-column">

                <span class="badge bg-success mb-2">

                    ${meal.strArea}

                </span>

                <h5 class="card-title">

                    ${meal.strMeal}

                </h5>

                <p class="card-text flex-grow-1">

                    ${meal.strInstructions
                        ? meal.strInstructions.substring(0,120)
                        : "Klik tombol detail untuk melihat resep lengkap."
                    }...

                </p>

                <div class="d-flex justify-content-between">

                    <a
                        href="detail.html?id=${meal.idMeal}"
                        class="btn btn-success">

                        Detail

                    </a>

                    <button
                        class="btn btn-danger favoriteBtn"
                        data-id="${meal.idMeal}">

                        <i class="fa-solid fa-heart"></i>

                    </button>

                </div>

            </div>

        </div>

    </div>

    `;

}

// ==========================================
// RESEP PILIHAN HARI INI
// ==========================================

async function loadRandomRecipe() {

    if (!featuredRecipe) return;

    featuredRecipe.innerHTML = `

        <div class="col-12 text-center py-5">

            <div class="spinner-border text-success"></div>

            <p class="mt-3">

                Memuat resep pilihan...

            </p>

        </div>

    `;

    try {

        const requests = [];

        for (let i = 0; i < 6; i++) {

            requests.push(

                getData(BASE_URL + "random.php")

            );

        }

        const results = await Promise.all(requests);

        featuredRecipe.innerHTML = "";

        results.forEach(data => {

            if (data && data.meals) {

                featuredRecipe.innerHTML +=

                    createRecipeCard(data.meals[0]);

            }

        });

    } catch (error) {

        featuredRecipe.innerHTML = `

        <div class="col-12">

            <div class="alert alert-danger text-center">

                Gagal memuat resep.

            </div>

        </div>

        `;

    }

}

// ==========================================
// LOAD CATEGORY
// ==========================================

async function loadCategory() {

    if (!categoryList) return;

    const data = await getData(
        BASE_URL + "categories.php"
    );

    if (!data || !data.categories) return;

    categoryList.innerHTML = "";

    data.categories.forEach(category => {

        categoryList.innerHTML += `

        <div class="col-lg-3 col-md-4 col-sm-6 mb-4">

            <div
                class="card category-card h-100 shadow-sm"
                data-category="${category.strCategory}">

                <img
                    src="${category.strCategoryThumb}"
                    class="card-img-top"
                    alt="${category.strCategory}">

                <div class="card-body text-center">

                    <h5>${category.strCategory}</h5>

                </div>

            </div>

        </div>

        `;

    });

}

// ==========================================
// LOAD COUNTRY
// ==========================================

async function loadCountry() {

    if (!countryList) return;

    const data = await getData(
        BASE_URL + "list.php?a=list"
    );

    if (!data || !data.meals) return;

    countryList.innerHTML = "";

    data.meals.forEach(country => {

        countryList.innerHTML += `

        <div class="col-lg-3 col-md-4 col-sm-6 mb-4">

            <div
                class="card country-card shadow-sm text-center"
                data-country="${country.strArea}">

                <div class="card-body">

                    <i class="fa-solid fa-earth-asia fa-2x text-success mb-3"></i>

                    <h5>${country.strArea}</h5>

                </div>

            </div>

        </div>

        `;

    });

}

// ==========================================
// KLIK KATEGORI
// ==========================================

$(document).on("click", ".category-card", async function () {

    const category = $(this).data("category");

    const data = await getData(
        BASE_URL + "filter.php?c=" + encodeURIComponent(category)
    );

    featuredRecipe.innerHTML = "";

    if (!data || !data.meals) {

        featuredRecipe.innerHTML = `

        <div class="col-12">

            <div class="alert alert-warning text-center">

                Resep kategori ${category} tidak ditemukan.

            </div>

        </div>

        `;

        return;

    }

    data.meals.forEach(meal => {

        featuredRecipe.innerHTML += createRecipeCard(meal);

    });

    window.scrollTo({

        top: document.getElementById("featured").offsetTop - 70,

        behavior: "smooth"

    });

});

// ==========================================
// KLIK NEGARA
// ==========================================

$(document).on("click", ".country-card", async function () {

    const area = $(this).data("country");

    const data = await getData(
        BASE_URL + "filter.php?a=" + encodeURIComponent(area)
    );

    featuredRecipe.innerHTML = "";

    if (!data || !data.meals) {

        featuredRecipe.innerHTML = `

        <div class="col-12">

            <div class="alert alert-warning text-center">

                Resep dari ${area} tidak ditemukan.

            </div>

        </div>

        `;

        return;

    }

    data.meals.forEach(meal => {

        featuredRecipe.innerHTML += createRecipeCard(meal);

    });

    window.scrollTo({

        top: document.getElementById("featured").offsetTop - 70,

        behavior: "smooth"

    });

});

// ==========================================
// SEARCH RECIPE
// ==========================================

if (searchBtn) {

    searchBtn.addEventListener(
        "click",
        searchRecipe
    );

}

if (searchInput) {

    searchInput.addEventListener(
        "keypress",
        function (e) {

            if (e.key === "Enter") {

                searchRecipe();

            }

        }
    );

}

async function searchRecipe() {

    const keyword = searchInput.value.trim();

    if (keyword === "") {

        Swal.fire({

            icon: "warning",
            title: "Peringatan",
            text: "Masukkan nama resep."

        });

        return;

    }

    const data = await getData(

        BASE_URL +
        "search.php?s=" +
        encodeURIComponent(keyword)

    );

    featuredRecipe.innerHTML = "";

    if (!data || !data.meals) {

        featuredRecipe.innerHTML = `

        <div class="col-12">

            <div class="alert alert-danger text-center">

                Resep tidak ditemukan.

            </div>

        </div>

        `;

        return;

    }

    data.meals.forEach(meal => {

        featuredRecipe.innerHTML +=

        createRecipeCard(meal);

    });

}

// ==========================================
// SEARCH INGREDIENT
// ==========================================

if (ingredientBtn) {

    ingredientBtn.addEventListener(

        "click",

        searchIngredient

    );

}

if (ingredientInput) {

    ingredientInput.addEventListener(

        "keypress",

        function (e) {

            if (e.key === "Enter") {

                searchIngredient();

            }

        }

    );

}

async function searchIngredient() {

    const keyword = ingredientInput.value.trim();

    if (keyword === "") {

        Swal.fire({

            icon: "warning",
            title: "Peringatan",
            text: "Masukkan nama bahan."

        });

        return;

    }

    const data = await getData(

        BASE_URL +
        "filter.php?i=" +
        encodeURIComponent(keyword)

    );

    ingredientResult.innerHTML = "";

    if (!data || !data.meals) {

        ingredientResult.innerHTML = `

        <div class="col-12">

            <div class="alert alert-danger text-center">

                Bahan tidak ditemukan.

            </div>

        </div>

        `;

        return;

    }

    data.meals.forEach(meal => {

        ingredientResult.innerHTML += `

        <div class="col-lg-4 col-md-6 mb-4">

            <div class="card recipe-card h-100 shadow-sm">

                <img
                    src="${meal.strMealThumb}"
                    class="card-img-top"
                    alt="${meal.strMeal}">

                <div class="card-body">

                    <h5 class="card-title">

                        ${meal.strMeal}

                    </h5>

                    <a
                        href="detail.html?id=${meal.idMeal}"
                        class="btn btn-success w-100">

                        Lihat Detail

                    </a>

                </div>

            </div>

        </div>

        `;

    });

}

/* ==========================================
   FAVORITE SYSTEM
   Part 5
========================================== */


// ==========================================
// AMBIL DATA FAVORIT DARI LOCAL STORAGE
// ==========================================

function getFavorites() {

    let favorites = localStorage.getItem("favorites");

    if (favorites) {
        return JSON.parse(favorites);
    } else {
        return [];
    }

}


// ==========================================
// SIMPAN DATA FAVORIT
// ==========================================

function saveFavorites(favorites) {

    localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
    );

}


// ==========================================
// TAMBAH FAVORIT
// ==========================================

function addFavorite(recipe) {


    let favorites = getFavorites();


    // cek apakah sudah ada

    let sudahAda = favorites.find(
        item => item.idMeal === recipe.idMeal
    );


    if (sudahAda) {

        alert("Resep sudah ada di favorit!");

        return;

    }


    favorites.push(recipe);


    saveFavorites(favorites);


    alert(
        recipe.strMeal +
        " berhasil ditambahkan ke favorit!"
    );


    tampilkanFavorite();

}



// ==========================================
// TAMPILKAN FAVORIT
// ==========================================

function tampilkanFavorite() {


    const favoriteContainer =
    document.getElementById(
        "favorite-container"
    );


    if (!favoriteContainer) return;


    let favorites = getFavorites();



    if (favorites.length === 0) {


        favoriteContainer.innerHTML = `

            <div class="empty-favorite">

                <h4>
                Belum ada resep favorit
                </h4>

                <p>
                Tambahkan resep kesukaan kamu
                </p>

            </div>

        `;


        return;

    }



    favoriteContainer.innerHTML = "";



    favorites.forEach(recipe => {


        favoriteContainer.innerHTML += `


        <div class="recipe-card">


            <img src="${recipe.strMealThumb}"
            alt="${recipe.strMeal}">


            <div class="recipe-content">


                <h5>
                ${recipe.strMeal}
                </h5>


                <button
                class="btn btn-danger"
                onclick="
                hapusFavorit('${recipe.idMeal}')
                ">

                Hapus Favorit

                </button>


            </div>


        </div>


        `;


    });


}



// ==========================================
// HAPUS FAVORIT
// ==========================================

function hapusFavorit(idMeal) {


    let favorites = getFavorites();



    favorites =
    favorites.filter(
        item => item.idMeal !== idMeal
    );



    saveFavorites(favorites);



    alert(
        "Resep berhasil dihapus dari favorit!"
    );



    tampilkanFavorite();


}



// ==========================================
// BUTTON FAVORIT PADA CARD RESEP
// ==========================================

function tombolFavorite(recipe) {


    return `


    <button
    class="btn btn-warning"
    onclick='addFavorite(${JSON.stringify(recipe)})'>


    ❤️ Tambah Favorit


    </button>


    `;


}



// ==========================================
// LOAD FAVORIT SAAT WEBSITE DIBUKA
// ==========================================

document.addEventListener(
"DOMContentLoaded",
()=>{


    tampilkanFavorite();


});

// ==========================================
// DARK MODE
// ==========================================

if (localStorage.getItem("theme") === "dark") {

    document.body.classList.add("dark");

}

if (darkMode) {

    darkMode.addEventListener("click", () => {

        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {

            localStorage.setItem(
                "theme",
                "dark"
            );

        } else {

            localStorage.setItem(
                "theme",
                "light"
            );

        }

    });

}

// ==========================================
// SCROLL TO TOP
// ==========================================

if (scrollTop) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 300) {

            scrollTop.style.display = "flex";

        } else {

            scrollTop.style.display = "none";

        }

    });

    scrollTop.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}

// ==========================================
// LOAD FAVORITE
// ==========================================

function loadFavorite() {

    if (!favoriteRecipe) return;

    const favorites = JSON.parse(
        localStorage.getItem("favorites")
    ) || [];

    favoriteRecipe.innerHTML = "";

    if (favorites.length === 0) {

        favoriteRecipe.innerHTML = `

        <div class="col-12">

            <div class="alert alert-info text-center">

                Belum ada resep favorit.

            </div>

        </div>

        `;

        return;

    }

    favorites.forEach(meal => {

        favoriteRecipe.innerHTML +=
        createRecipeCard(meal);

    });

}

// ==========================================
// INITIAL LOAD
// ==========================================

document.addEventListener(
    "DOMContentLoaded",
    () => {

        loadRandomRecipe();

        loadCategory();

        loadCountry();

        loadFavorite();

    }
);