// ==========================================================================
// Default Mock Recipes Data
// ==========================================================================

const DEFAULT_RECIPES = [
    {
        id: "default-challah",
        title: "חלת השבת המושלמת",
        category: "אפייה",
        difficulty: "קל",
        time: 150, // 2.5 hours total (with rising)
        servings: 2,
        description: "חלה רכה, זהובה ואוורירית במיוחד עם ניחוח של בית. מתכון פשוט ומנצח שיהפוך את שישי שלכם לחגיגי.",
        image: "assets/challah.png",
        ingredients: [
            "1 קילוגרם קמח לבן מנופה",
            "2 כפות שמרים יבשים",
            "4 כפות סוכר",
            "2 כוסות מים פושרים",
            "1/2 כוס שמן קנולה",
            "2 ביצים (אחת לבצק, אחת להברשה)",
            "1 כף מלח",
            "2 כפות שומשום או פרג לקישוט"
        ],
        instructions: [
            "בקערת מיקסר או קערה גדולה מערבבים את הקמח, השמרים היבשים והסוכר.",
            "יוצרים גומה במרכז ומוסיפים את המים הפושרים, ביצה אחת ואת השמן. מתחילים ללוש במהירות נמוכה.",
            "לאחר 2 דקות של לישה מוסיפים את המלח וממשיכים ללוש כ-8 עד 10 דקות נוספות, עד שמתקבל בצק גמיש, חלק ומעט דביק.",
            "משמנים מעט קערה גדולה, מעבירים אליה את הבצק, מכסים בניילון נצמד או מגבת לחה ומתפיחים כשעה וחצי או עד שהבצק מכפיל את נפחו.",
            "מחלקים את הבצק ל-2 חלקים שווים (לשתי חלות). מכל חלק יוצרים 3 או 4 רצועות וקולעים לחלות.",
            "מניחים את החלות על תבנית מרופדת בנייר אפייה, מכסים במגבת קלה ומתפיחים שוב כ-30 עד 40 דקות.",
            "מחממים תנור ל-180 מעלות. מברישים את החלות בביצה טרופה ומפזרים שומשום בנדיבות.",
            "אופים כ-25 עד 30 דקות עד שהחלות שחומות וזהובות מכל הצדדים (כשמקישים על תחתית החלה היא צריכה להישמע חלולה)."
        ]
    },
    {
        id: "default-shakshuka",
        title: "שקשוקה עגבניות פיקנטית",
        category: "בישול",
        difficulty: "קל",
        time: 30,
        servings: 4,
        description: "השקשוקה הקלאסית, עם רוטב עגבניות עשיר, שום שרוף במידה, פלפלים אדומים וביצים רכות בדיוק כמו שצריך. מומלץ להגיש עם לחם טרי לניגוב.",
        image: "assets/shakshuka.png",
        ingredients: [
            "4 כפות שמן זית",
            "1 פלפל אדום גדול חתוך לרצועות דקות",
            "1 פלפל חריף (לפי הטעם) קצוץ דק",
            "6 שיני שום כתושות",
            "1 קופסה עגבניות מרוסקות (400 גרם)",
            "3 עגבניות בשלות חתוכות לקוביות",
            "1 כף פפריקה מתוקה",
            "1 כפית כמון",
            "1 כפית מלח",
            "1/2 כפית פלפל שחור",
            "6 ביצים",
            "1/4 כוס פטרוזיליה קצוצה לעיטור"
        ],
        instructions: [
            "במחבת רחבה ועמוקה (סוטאז') מחממים שמן זית על אש בינונית.",
            "מוסיפים את רצועות הפלפל האדום והפלפל החריף ומטגנים כ-5-7 דקות עד שהם מתרככים מעט.",
            "מוסיפים את שום הכתוש ומטגנים כדקה נוספת (להיזהר שלא לשרוף את שום כדי שלא יהיה מר).",
            "מוסיפים את קוביות העגבניות הטריות ואת העגבניות המרוסקות מקופסה. מערבבים היטב.",
            "מתבלים בפפריקה מתוקה, כמון, מלח ופלפל שחור. מביאים לרתיחה, מנמיכים את האש, מכסים את המחבת ומבשלים כ-15 דקות עד לקבלת רוטב סמיך ועשיר.",
            "בעזרת כף יוצרים 'גומות' קטנות ברוטב ושוברים לתוך כל גומה ביצה.",
            "מכסים את המחבת ומבשלים על אש קטנה עוד כ-6 עד 8 דקות, עד שחלבון הביצה יציב אך החלמון נשאר רך ונוזלי.",
            "מפזרים פטרוזיליה קצוצה מלמעלה ומגישים חם ישירות מהמחבת לשולחן."
        ]
    },
    {
        id: "default-malabi",
        title: "מלבי שמנת חגיגי",
        category: "קינוחים",
        difficulty: "קל",
        time: 20, // and cooling
        servings: 6,
        description: "קינוח כפות ים תיכוני קלאסי, עשיר וקרמי בטירוף, מבוסס על שמנת וחלב עם ניחוח עדין של מי ורדים, סירופ אדום מתוק, קוקוס ובוטנים קצוצים.",
        image: "assets/malabi.png",
        ingredients: [
            "2.5 כוסות חלב (600 מ\"ל)",
            "1 מכל שמנת מתוקה (250 מ\"ל)",
            "5 כפות קורנפלור (50 גרם)",
            "1/2 כוס סוכר (100 גרם)",
            "1 כפית תמצית וניל איכותית",
            "1 כף מי ורדים",
            "1/2 כוס סירופ למלבי (או סירופ פטל ביתי מרוכז)",
            "1/2 כוס קוקוס טחון",
            "1/2 כוס פיסטוקים או בוטנים קצוצים"
        ],
        instructions: [
            "בסיר קטן מניחים 2 כוסות חלב, את השמנת המתוקה והסוכר. מביאים לסף רתיחה על אש בינונית תוך כדי ערבוב להמסת הסוכר.",
            "בקערה קטנה נפרדת מערבבים היטב את חצי כוס החלב שנותרה עם הקורנפלור עד שאין גושים בכלל.",
            "כשהחלב בסיר מתחיל לבעבע קלות, מנמיכים את האש למינימום ויוצקים לתוכו את תערובת הקורנפלור בזרם דק תוך כדי טריפה מתמדת עם מטרפה ידנית.",
            "ממשיכים לטרוף ללא הפסקה במשך כ-2-3 דקות על אש נמוכה מאוד, עד שהתערובת מסמיכה מאוד ומגיעה למרקם של פודינג חלק.",
            "מורידים מהאש, מוסיפים פנימה את תמצית הווניל ומי הוורדים ומערבבים היטב.",
            "יוצקים את התערובת החמה לכוסות הגשה אישיות או לקעריות קטנות. מניחים להצטנן בטמפרטורת החדר.",
            "מכסים את הכוסות בניילון נצמד ומעבירים למקרר ל-4 שעות לפחות (רצוי לילה שלם) להתייצבות מלאה.",
            "לפני ההגשה: יוצקים כף או שתיים של סירופ מלבי מעל כל מנה, ומקשטים בקוקוס טחון ובפיסטוקים/בוטנים קצוצים."
        ]
    },
    {
        id: "default-pasta",
        title: "פסטה עגבניות וריחן ב-15 דקות",
        category: "מהיר וקל",
        difficulty: "קל",
        time: 15,
        servings: 3,
        description: "מנת פסטה מהירה במיוחד עם רוטב עגבניות טריות, שום, שמן זית שופע ועלי בזיליקום רעננים. פתרון מושלם לארוחת צהריים או ערב זריזה ומנחמת.",
        image: "assets/pasta.png",
        ingredients: [
            "1 חבילה פסטה שאוהבים (500 גרם)",
            "3 כפות שמן זית",
            "4 שיני שום פרוסות דק",
            "1 קופסה עגבניות שרי שלמות במיץ (400 גרם) או עגבניות חתוכות דק",
            "1 כפית סוכר (לאיזון החמיצות)",
            "1 כפית מלח",
            "1/2 כפית פלפל שחור גרוס",
            "1 כוס עלי בזיליקום טריים ושטופים",
            "1/2 כוס גבינת פרמזן מגוררת (אופציונלי)"
        ],
        instructions: [
            "בסיר גדול עם שפע מים רותחים ומלח מבשלים את הפסטה לפי הוראות היצרן לרמת אל-דנטה. שומרים חצי כוס ממי בישול הפסטה לפני שמסננים אותה.",
            "במקביל, במחבת רחבה מחממים שמן זית על אש בינונית.",
            "מוסיפים את פרוסות השום ומטגנים כדקה עד שהן מפיצות ריח (לא להזהיב יותר מדי כדי שלא יישרף).",
            "מוסיפים בזהירות את עגבניות השרי/העגבניות החתוכות, מתבלים בסוכר, מלח ופלפל שחור ומביאים לבעבוע עדין.",
            "מבשלים את הרוטב על אש בינונית-נמוכה כ-8-10 דקות, תוך כדי מחיצה קלה של עגבניות השרי בעזרת מזלג או כף עץ כדי שישחררו את המיצים שלהן.",
            "מוסיפים את פסטה המסוננת ישירות למחבת הרוטב. מוסיפים כ-3-4 כפות ממי הבישול ששמרנו ומערבבים היטב על אש גבוהה במשך דקה כדי שהרוטב יעטוף את פסטה.",
            "מכבים את האש, מוסיפים את עלי הבזיליקום הטריים ומערבבים קלות.",
            "מחלקים לצלחות הגשה, מפזרים מעל גבינת פרמזן ומגישים מיד."
        ]
    }
];

// Default fallback images for categories if user doesn't provide one
const CATEGORY_DEFAULT_IMAGES = {
    "אפייה": "assets/challah.png",
    "בישול": "assets/shakshuka.png",
    "קינוחים": "assets/malabi.png",
    "מהיר וקל": "assets/pasta.png"
};

// ==========================================================================
// Application State
// ==========================================================================

let recipes = [];
let currentCategory = "all";
let searchQuery = "";
let activeRecipe = null;
let currentServings = 4;

// ==========================================================================
// Ingredients Parser Helpers
// ==========================================================================

/**
 * Parses an ingredient string to separate its numerical value (quantity) from description
 * Handles integers, decimals, and Hebrew fractions (e.g. 1/2, 3/4)
 */
function parseIngredient(ingredientStr) {
    const str = ingredientStr.trim();
    // Regex for capturing numbers/fractions at the beginning of the line
    // Group 1 matches: composite fractions (e.g., "1 1/2"), fractions (e.g., "1/2"), or integers/decimals (e.g., "3", "2.5")
    const numRegex = /^(\d+\s+\d+\/\d+|\d+\/\d+|\d+(\.\d+)?)\s*(.*)$/;
    const match = str.match(numRegex);

    if (match) {
        const numStr = match[1];
        const restText = match[3] || match[4] || ""; // Match contents after number
        let val = 0;

        if (numStr.includes('/')) {
            if (numStr.includes(' ')) {
                const parts = numStr.split(/\s+/);
                const integerPart = parseFloat(parts[0]);
                const fracParts = parts[1].split('/');
                val = integerPart + (parseFloat(fracParts[0]) / parseFloat(fracParts[1]));
            } else {
                const fracParts = numStr.split('/');
                val = parseFloat(fracParts[0]) / parseFloat(fracParts[1]);
            }
        } else {
            val = parseFloat(numStr);
        }

        return {
            value: val,
            originalNumberStr: numStr,
            restText: restText.trim()
        };
    }

    return {
        value: null,
        originalNumberStr: null,
        restText: str
    };
}

/**
 * Formats a decimal number back into a clean Hebrew culinary representation (fraction or clean decimal)
 */
function formatIngredientValue(val) {
    if (!val) return '';
    
    // If it's very close to an integer, round it
    if (Math.abs(val - Math.round(val)) < 0.01) {
        return Math.round(val).toString();
    }
    
    const integerPart = Math.floor(val);
    const decimalPart = val % 1;
    let fractionStr = '';
    
    // Identify standard kitchen fractions
    if (Math.abs(decimalPart - 0.5) < 0.05) fractionStr = '1/2';
    else if (Math.abs(decimalPart - 0.25) < 0.05) fractionStr = '1/4';
    else if (Math.abs(decimalPart - 0.75) < 0.05) fractionStr = '3/4';
    else if (Math.abs(decimalPart - 0.33) < 0.05) fractionStr = '1/3';
    else if (Math.abs(decimalPart - 0.67) < 0.05) fractionStr = '2/3';
    else {
        // Fallback to 1 decimal place, stripping trailing zeros
        return val.toFixed(1).replace('.0', '');
    }
    
    return integerPart > 0 ? `${integerPart} ${fractionStr}` : fractionStr;
}

/**
 * Scale ingredient text based on base servings and target servings
 */
function scaleIngredientText(ingredientStr, baseServings, targetServings) {
    const parsed = parseIngredient(ingredientStr);
    
    if (parsed.value === null) {
        // No number found, return text as-is
        return ingredientStr;
    }
    
    const scaledVal = (parsed.value / baseServings) * targetServings;
    const formattedVal = formatIngredientValue(scaledVal);
    
    return `${formattedVal} ${parsed.restText}`;
}

// ==========================================================================
// Core Application Logic & Rendering
// ==========================================================================

/**
 * Initialize recipes list by combining defaults with localStorage data
 */
function initRecipes() {
    const storedRecipes = localStorage.getItem('my_recipes');
    if (storedRecipes) {
        try {
            recipes = [...DEFAULT_RECIPES, ...JSON.parse(storedRecipes)];
        } catch (e) {
            console.error("Error parsing stored recipes:", e);
            recipes = [...DEFAULT_RECIPES];
        }
    } else {
        recipes = [...DEFAULT_RECIPES];
    }
}

/**
 * Saves current user recipes to local storage
 */
function saveUserRecipes() {
    const userOnlyRecipes = recipes.filter(r => !r.id.startsWith('default-'));
    localStorage.setItem('my_recipes', JSON.stringify(userOnlyRecipes));
}

/**
 * Render the recipe cards grid based on active search & filter state
 */
function renderRecipeGrid() {
    const grid = document.getElementById('recipeGrid');
    const emptyState = document.getElementById('emptyState');
    grid.innerHTML = '';
    
    // Filter & Search recipes
    const filteredRecipes = recipes.filter(recipe => {
        const matchesCategory = currentCategory === 'all' || recipe.category === currentCategory;
        const matchesSearch = recipe.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                              recipe.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                              recipe.ingredients.some(ing => ing.toLowerCase().includes(searchQuery.toLowerCase()));
        return matchesCategory && matchesSearch;
    });
    
    if (filteredRecipes.length === 0) {
        emptyState.classList.remove('hidden');
        grid.classList.add('hidden');
        return;
    }
    
    emptyState.classList.add('hidden');
    grid.classList.remove('hidden');
    
    filteredRecipes.forEach(recipe => {
        const card = document.createElement('div');
        card.className = 'recipe-card';
        card.setAttribute('data-id', recipe.id);
        
        const cardImg = recipe.image || CATEGORY_DEFAULT_IMAGES[recipe.category] || CATEGORY_DEFAULT_IMAGES["מהיר וקל"];
        
        card.innerHTML = `
            <div class="card-image-wrapper">
                <img class="card-image" src="${cardImg}" alt="${recipe.title}" loading="lazy">
                <span class="card-badge">${recipe.category}</span>
            </div>
            <div class="card-content">
                <h3>${recipe.title}</h3>
                <p class="card-desc">${recipe.description || 'ללא תיאור נוסף.'}</p>
                <div class="card-meta">
                    <div class="meta-group">
                        <i class="fa-regular fa-clock"></i>
                        <span>${formatTime(recipe.time)}</span>
                    </div>
                    <div class="meta-group">
                        <i class="fa-solid fa-gauge-simple-high"></i>
                        <span>${recipe.difficulty}</span>
                    </div>
                </div>
            </div>
        `;
        
        card.addEventListener('click', () => openRecipeDetail(recipe));
        grid.appendChild(card);
    });
}

/**
 * Utility: format time (e.g. 150 minutes -> 2.5 hours)
 */
function formatTime(minutes) {
    if (!minutes) return '-';
    if (minutes < 60) return `${minutes} דקות`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (mins === 0) {
        return hours === 1 ? 'שעה' : `${hours} שעות`;
    }
    return `${hours} שעות ו-${mins} דק'`;
}

// ==========================================================================
// Modal Handlers
// ==========================================================================

/**
 * Open Recipe Detail Modal
 */
function openRecipeDetail(recipe) {
    activeRecipe = recipe;
    currentServings = recipe.servings || 4;
    
    // Set text elements
    document.getElementById('modalTitle').textContent = recipe.title;
    document.getElementById('modalCategory').textContent = recipe.category;
    document.getElementById('modalTime').textContent = formatTime(recipe.time);
    document.getElementById('modalDifficulty').textContent = recipe.difficulty;
    document.getElementById('modalDescription').textContent = recipe.description || '';
    
    // Set hero image
    const imgUrl = recipe.image || CATEGORY_DEFAULT_IMAGES[recipe.category] || CATEGORY_DEFAULT_IMAGES["מהיר וקל"];
    document.getElementById('modalHeroImage').style.backgroundImage = `url('${imgUrl}')`;
    
    // Update servings UI
    updateServingsDisplay();
    
    // Render list of ingredients & instructions
    renderIngredientsList();
    renderInstructionsList();
    
    // Show Modal
    document.getElementById('recipeModal').classList.remove('hidden');
    document.body.style.overflow = 'hidden'; // Disable scroll on background
}

function closeRecipeDetail() {
    document.getElementById('recipeModal').classList.add('hidden');
    document.body.style.overflow = ''; // Restore scroll
    activeRecipe = null;
}

/**
 * Render ingredients list inside the detail modal
 */
function renderIngredientsList() {
    const list = document.getElementById('modalIngredientsList');
    list.innerHTML = '';
    
    if (!activeRecipe || !activeRecipe.ingredients) return;
    
    activeRecipe.ingredients.forEach((ing, index) => {
        const li = document.createElement('li');
        
        // Scale quantity
        const scaledText = scaleIngredientText(ing, activeRecipe.servings, currentServings);
        
        const checkboxId = `ing-${index}`;
        li.innerHTML = `
            <input type="checkbox" id="${checkboxId}" aria-label="${scaledText}">
            <label for="${checkboxId}">${scaledText}</label>
        `;
        
        // Toggle crossed state on click
        li.addEventListener('click', (e) => {
            if (e.target.tagName !== 'INPUT') {
                const checkbox = li.querySelector('input');
                checkbox.checked = !checkbox.checked;
            }
            if (li.querySelector('input').checked) {
                li.classList.add('checked');
            } else {
                li.classList.remove('checked');
            }
        });
        
        list.appendChild(li);
    });
}

/**
 * Render instructions steps inside the detail modal
 */
function renderInstructionsList() {
    const list = document.getElementById('modalInstructionsList');
    list.innerHTML = '';
    
    if (!activeRecipe || !activeRecipe.instructions) return;
    
    activeRecipe.instructions.forEach(step => {
        const li = document.createElement('li');
        li.innerHTML = `<p>${step}</p>`;
        list.appendChild(li);
    });
}

/**
 * Updates the servings indicator display
 */
function updateServingsDisplay() {
    document.getElementById('modalServings').textContent = currentServings;
}

// Servings adjustment event listeners
document.getElementById('increaseServings').addEventListener('click', () => {
    currentServings++;
    updateServingsDisplay();
    renderIngredientsList();
});

document.getElementById('decreaseServings').addEventListener('click', () => {
    if (currentServings > 1) {
        currentServings--;
        updateServingsDisplay();
        renderIngredientsList();
    }
});

// ==========================================================================
// Add Recipe Functionality
// ==========================================================================

function openAddRecipeModal() {
    document.getElementById('addRecipeModal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeAddRecipeModal() {
    document.getElementById('addRecipeModal').classList.add('hidden');
    document.body.style.overflow = '';
    document.getElementById('addRecipeForm').reset();
}

/**
 * Handle new recipe form submission
 */
document.getElementById('addRecipeForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const title = document.getElementById('recipeTitle').value.trim();
    const category = document.getElementById('recipeCategory').value;
    const difficulty = document.getElementById('recipeDifficulty').value;
    const time = parseInt(document.getElementById('recipeTime').value, 10);
    const servings = parseInt(document.getElementById('recipeServings').value, 10);
    const description = document.getElementById('recipeDescription').value.trim();
    const imageUrl = document.getElementById('recipeImageUrl').value.trim();
    
    // Parse ingredients & instructions from textareas (split by lines)
    const ingredients = document.getElementById('recipeIngredients').value
        .split('\n')
        .map(line => line.trim())
        .filter(line => line.length > 0);
        
    const instructions = document.getElementById('recipeInstructions').value
        .split('\n')
        .map(line => line.trim())
        .filter(line => line.length > 0);
        
    // Create new recipe object
    const newRecipe = {
        id: `user-${Date.now()}`,
        title,
        category,
        difficulty,
        time,
        servings,
        description,
        image: imageUrl || null, // UI will fallback to category default image if null
        ingredients,
        instructions
    };
    
    // Add to global state, save, and refresh grid
    recipes.push(newRecipe);
    saveUserRecipes();
    renderRecipeGrid();
    
    // Close modal
    closeAddRecipeModal();
});

// ==========================================================================
// Theme (Light/Dark Mode) Toggle
// ==========================================================================

function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    const icon = document.querySelector('#themeToggle i');
    if (theme === 'dark') {
        icon.className = 'fa-solid fa-sun';
    } else {
        icon.className = 'fa-solid fa-moon';
    }
}

// ==========================================================================
// Event Listeners initialization
// ==========================================================================

// Close modal handlers (clicking backdrop or close buttons)
document.getElementById('closeRecipeModalBtn').addEventListener('click', closeRecipeDetail);
document.getElementById('recipeModal').querySelector('.modal-backdrop').addEventListener('click', closeRecipeDetail);

document.getElementById('closeAddRecipeModalBtn').addEventListener('click', closeAddRecipeModal);
document.getElementById('addRecipeModal').querySelector('.modal-backdrop').addEventListener('click', closeAddRecipeModal);
document.getElementById('cancelAddRecipeBtn').addEventListener('click', closeAddRecipeModal);

document.getElementById('addRecipeBtn').addEventListener('click', openAddRecipeModal);
document.getElementById('themeToggle').addEventListener('click', toggleTheme);

// Search input handling (with simple debounce-like behavior)
document.getElementById('searchInput').addEventListener('input', (e) => {
    searchQuery = e.target.value.trim();
    renderRecipeGrid();
});

// Category filtering buttons
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        // Toggle active button style
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Update category state & re-render
        currentCategory = btn.getAttribute('data-category');
        renderRecipeGrid();
    });
});

// ESC key to close any active modal
window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeRecipeDetail();
        closeAddRecipeModal();
    }
});

// ==========================================================================
// Application Startup
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initRecipes();
    renderRecipeGrid();
});
