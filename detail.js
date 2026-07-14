/* ==========================================
   DapurKita
   detail.js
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

const loadingScreen =
document.getElementById("loading-screen");

const detailImage =
document.getElementById("detailImage");

const detailTitle =
document.getElementById("detailTitle");

const detailCountry =
document.getElementById("detailCountry");

const detailCategory =
document.getElementById("detailCategory");

const detailCategoryName =
document.getElementById("detailCategoryName");

const detailArea =
document.getElementById("detailArea");

const detailTags =
document.getElementById("detailTags");

const detailDescription =
document.getElementById("detailDescription");

const ingredientList =
document.getElementById("ingredientList");

const instructionContent =
document.getElementById("instructionContent");

const youtubeVideo =
document.getElementById("youtubeVideo");

const favoriteBtn =
document.getElementById("favoriteBtn");

const darkMode =
document.getElementById("darkMode");

const scrollTop =
document.getElementById("scrollTop");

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
// FETCH DATA API
// ==========================================

async function getData(url) {

    try {

        const response = await fetch(url);

        if (!response.ok) {

            throw new Error("Gagal mengambil data API");

        }

        return await response.json();

    } catch (error) {

        console.error(error);

        Swal.fire({

            icon: "error",
            title: "Oops...",
            text: "Data resep gagal dimuat."

        });

        return null;

    }

}

// ==========================================
// AMBIL PARAMETER ID DARI URL
// Contoh:
// detail.html?id=52772
// ==========================================

const params =
new URLSearchParams(window.location.search);

const mealId =
params.get("id");

if (!mealId) {

    Swal.fire({

        icon: "warning",
        title: "ID Tidak Ditemukan",
        text: "Resep yang diminta tidak tersedia."

    }).then(() => {

        window.location.href = "index.html";

    });

}

// ==========================================
// LOAD DETAIL RECIPE
// ==========================================

async function loadDetailRecipe() {

    const data = await getData(
        BASE_URL + "lookup.php?i=" + mealId
    );

    if (!data || !data.meals) {

        Swal.fire({

            icon: "error",
            title: "Resep Tidak Ditemukan",
            text: "Data resep gagal dimuat."

        }).then(() => {

            window.location.href = "index.html";

        });

        return;

    }

    const meal = data.meals[0];

    // ======================================
    // GAMBAR RESEP
    // ======================================

    detailImage.src = meal.strMealThumb;
    detailImage.alt = meal.strMeal;

    // ======================================
    // JUDUL RESEP
    // ======================================

    detailTitle.textContent =
    meal.strMeal;

    // ======================================
    // NEGARA
    // ======================================

    detailCountry.textContent =
    meal.strArea;

    detailArea.textContent =
    meal.strArea;

    // ======================================
    // KATEGORI
    // ======================================

    detailCategory.textContent =
    meal.strCategory;

    detailCategoryName.textContent =
    meal.strCategory;

    // ======================================
    // TAG MAKANAN
    // ======================================

    if (meal.strTags) {

        const tags =
        meal.strTags.split(",");

        detailTags.innerHTML = "";

        tags.forEach(tag => {

            detailTags.innerHTML += `

            <span class="badge bg-success me-2 mb-2">

                ${tag.trim()}

            </span>

            `;

        });

    } else {

        detailTags.innerHTML = `

        <span class="badge bg-secondary">

            Tidak ada tag

        </span>

        `;

    }

    // ======================================
    // RINGKASAN RESEP
    // ======================================

    detailDescription.textContent =
    meal.strInstructions.substring(0, 300) + "...";

    // Part berikutnya akan mengisi:
    // - daftar bahan
    // - langkah memasak
    // - video YouTube

    loadIngredients(meal);

    loadInstructions(meal);

    loadYoutube(meal);

}

// ==========================================
// LOAD INGREDIENTS
// ==========================================

function loadIngredients(meal) {

    if (!ingredientList) return;

    ingredientList.innerHTML = "";

    for (let i = 1; i <= 20; i++) {

        const ingredient = meal["strIngredient" + i];
        const measure = meal["strMeasure" + i];

        if (
            ingredient &&
            ingredient.trim() !== ""
        ) {

            ingredientList.innerHTML += `

            <div class="col-lg-4 col-md-6 mb-4">

                <div class="card h-100 border-0 shadow-sm rounded-4">

                    <div class="card-body">

                        <div class="d-flex align-items-center">

                            <div class="ingredient-icon me-3">

                                <i class="fa-solid fa-carrot fa-2x text-success"></i>

                            </div>

                            <div>

                                <h5 class="fw-bold mb-1">

                                    ${ingredient}

                                </h5>

                                <p class="text-muted mb-0">

                                    ${measure ? measure : "-"}

                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

            `;

        }

    }

    if (ingredientList.innerHTML.trim() === "") {

        ingredientList.innerHTML = `

        <div class="col-12">

            <div class="alert alert-warning text-center">

                Tidak ada daftar bahan yang tersedia.

            </div>

        </div>

        `;

    }

}

// ==========================================
// LOAD INSTRUCTIONS
// ==========================================

function loadInstructions(meal) {

    if (!instructionContent) return;

    if (
        meal.strInstructions &&
        meal.strInstructions.trim() !== ""
    ) {

        const steps = meal.strInstructions
            .split(/\r?\n/)
            .filter(step => step.trim() !== "");

        let html = "";

        steps.forEach((step, index) => {

            html += `

            <div class="instruction-item mb-4">

                <h5 class="fw-bold text-success">

                    <i class="fa-solid fa-utensils me-2"></i>

                    Langkah ${index + 1}

                </h5>

                <p class="mb-0">

                    ${step}

                </p>

            </div>

            `;

        });

        instructionContent.innerHTML = html;

    } else {

        instructionContent.innerHTML = `

        <div class="alert alert-warning text-center">

            Langkah memasak belum tersedia.

        </div>

        `;

    }

}

// ==========================================
// LOAD YOUTUBE VIDEO
// ==========================================

function loadYoutube(meal) {

    if (!youtubeVideo) return;

    if (
        meal.strYoutube &&
        meal.strYoutube.trim() !== ""
    ) {

        const embedUrl = meal.strYoutube.replace(
            "watch?v=",
            "embed/"
        );

        youtubeVideo.src = embedUrl;

        youtubeVideo.style.display = "block";

    } else {

        youtubeVideo.style.display = "none";

        const videoSection =
        document.getElementById("video");

        if (videoSection) {

            videoSection.innerHTML = `

            <div class="container">

                <div class="alert alert-secondary text-center">

                    <i class="fa-solid fa-video-slash me-2"></i>

                    Video tutorial belum tersedia untuk resep ini.

                </div>

            </div>

            `;

        }

    }

}

// ==========================================
// FAVORITE SYSTEM
// ==========================================

function getFavorites() {

    return JSON.parse(
        localStorage.getItem("favorites")
    ) || [];

}

function saveFavorites(favorites) {

    localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
    );

}

if (favoriteBtn) {

    favoriteBtn.addEventListener("click", async () => {

        const data = await getData(
            BASE_URL + "lookup.php?i=" + mealId
        );

        if (!data || !data.meals) {

            Swal.fire({

                icon: "error",
                title: "Error",
                text: "Data resep gagal dimuat."

            });

            return;

        }

        const meal = data.meals[0];

        let favorites = getFavorites();

        const exist = favorites.find(item =>
            item.idMeal === meal.idMeal
        );

        if (exist) {

            Swal.fire({

                icon: "info",
                title: "Sudah Ada",
                text: "Resep sudah ada di favorit."

            });

            return;

        }

        favorites.push(meal);

        saveFavorites(favorites);

        Swal.fire({

            icon: "success",
            title: "Berhasil",
            text: "Resep berhasil ditambahkan ke favorit."

        });

    });

}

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

            scrollTop.style.display = "block";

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
// INITIAL LOAD
// ==========================================

document.addEventListener(
    "DOMContentLoaded",
    () => {

        if (mealId) {

            loadDetailRecipe();

        }

    }
);