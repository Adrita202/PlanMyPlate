// PlanMyPlate - Gen Z Meal Planning JavaScript

// Global variables
let currentUserProfile = {};
let currentMealPlan = {};

// DOM Elements
const userForm = document.getElementById('userForm');
const mealSection = document.getElementById('mealSection');

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    console.log('PlanMyPlate loaded! 🚀');
    setupEventListeners();
});

// Event Listeners
function setupEventListeners() {
    userForm.addEventListener('submit', handleFormSubmission);
    
    // Add some fun interactions
    addHoverEffects();

    // Delegated handler for info buttons to satisfy CSP (no inline handlers)
    document.addEventListener('click', (e) => {
        const infoBtn = e.target.closest('.info-btn');
        if (infoBtn && infoBtn.dataset && infoBtn.dataset.toggleTarget) {
            e.preventDefault();
            toggleDescription(infoBtn.dataset.toggleTarget);
        }
    });

    // Wire action buttons by IDs (no inline handlers)
    const btnDownload = document.getElementById('btn-download-pdf');
    if (btnDownload) {
        btnDownload.addEventListener('click', () => {
            if (typeof downloadPDF === 'function') {
                downloadPDF();
            } else {
                alert('Download not implemented yet.');
            }
        });
    }

    const btnEmail = document.getElementById('btn-email-plan');
    if (btnEmail) {
        btnEmail.addEventListener('click', () => {
            if (typeof emailPlan === 'function') {
                emailPlan();
            } else {
                alert('Email feature not implemented yet.');
            }
        });
    }

    const btnNew = document.getElementById('btn-generate-new');
    if (btnNew) {
        btnNew.addEventListener('click', (event) => {
            // Reuse existing generateNew logic
            generateNew.call(null, event);
        });
    }
}

// Handle form submission
async function handleFormSubmission(e) {
    e.preventDefault();
    
    // Show loading state
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span>Creating your meal plan... ✨</span>';
    submitBtn.disabled = true;
    
    try {
        // Collect form data
        currentUserProfile = {
            name: document.getElementById('name').value.trim(),
            age: parseInt(document.getElementById('age').value),
            weight: parseInt(document.getElementById('weight').value),
            state: document.getElementById('state').value,
            healthGoal: document.getElementById('healthGoal').value,
            dietType: document.getElementById('dietType').value,
            budget: parseInt(document.getElementById('budget').value),
            favorites: document.getElementById('favorites').value.trim(),
            dislikes: document.getElementById('dislikes').value.trim()
        };
        
        console.log('🚀 Calling real API with user profile:', currentUserProfile);
        
        // Call actual API instead of simulation
        const mealPlanResponse = await callMealPlanAPI(currentUserProfile);
        
        if (mealPlanResponse.success) {
            // Display the AI-generated meal plan
            displayMealPlan(mealPlanResponse.mealPlan, mealPlanResponse.totalNutrition);
            
            // Show meal section
            mealSection.classList.remove('hidden');
            
            // Smooth scroll to meal section
            mealSection.scrollIntoView({ behavior: 'smooth' });
        } else {
            throw new Error(mealPlanResponse.message || 'Failed to generate meal plan');
        }
        
    } catch (error) {
        console.error('Error generating meal plan:', error);
        alert('Oops! Something went wrong. Please try again! 😅');
    } finally {
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }
}

// Call actual meal plan API
async function callMealPlanAPI(userProfile) {
    console.log('📡 Making API call to /api/meals/generate...');
    
    try {
        const response = await fetch('/api/meals/generate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userProfile)
        });
        
        console.log('📡 API response status:', response.status);
        
        if (!response.ok) {
            throw new Error(`API call failed with status: ${response.status}`);
        }
        
        const data = await response.json();
        console.log('✅ API response received:', data);
        
        return data;
    } catch (error) {
        console.error('❌ API call failed:', error);
        throw error;
    }
}

// Display meal plan from API response
function displayMealPlan(mealPlan, totalNutrition) {
    console.log('🍽️ Displaying AI-generated meal plan:', mealPlan);
    
    // Update each meal type with complete meal combinations
    updateMealType('breakfast', mealPlan.breakfast);
    updateMealType('lunch', mealPlan.lunch);  
    updateMealType('dinner', mealPlan.dinner);
    updateMealType('snacks', mealPlan.snacks);
    
    // Update nutrition information
    updateNutritionInfo(totalNutrition);
    
    console.log('✅ Meal plan displayed successfully');
}

// Update individual meal type display
function updateMealType(mealType, mealData) {
    if (!mealData) {
        console.warn(`⚠️ No data for ${mealType}`);
        return;
    }
    
    console.log(`🍽️ Updating ${mealType} with data:`, mealData);
    
    // Update basic option
    if (mealData.basic) {
        updateMealOption(mealType, 'basic', mealData.basic);
    }
    
    // Update premium option  
    if (mealData.premium) {
        updateMealOption(mealType, 'premium', mealData.premium);
    }
}

// Update individual meal option (basic or premium)
function updateMealOption(mealType, tier, mealData) {
    // const nameElement = document.getElementById(`${mealType}-${tier}-name`);
    // const priceElement = document.getElementById(`${mealType}-${tier}-price`);
    // const summaryElement = document.getElementById(`${mealType}-${tier}-summary`);
    // const descElement = document.getElementById(`${mealType}-${tier}-desc`);
    if (!mealType || !tier || !mealData) {
        console.warn('⚠️ Missing required parameters:', { mealType, tier, mealData });
        return;
    }

    console.log(`🔄 Updating ${mealType} ${tier} option:`, mealData.name);
    
    const elements = {
        name: document.getElementById(`${mealType}-${tier}-name`),
        price: document.getElementById(`${mealType}-${tier}-price`),
        summary: document.getElementById(`${mealType}-${tier}-summary`),
        desc: document.getElementById(`${mealType}-${tier}-desc`)
    };
    
    // Log missing elements for debugging
    Object.entries(elements).forEach(([key, element]) => {
        if (!element) {
            console.warn(`⚠️ Missing ${key} element for ${mealType}-${tier}`);
        }
    });
    
    // Update meal name
    if (elements.name && mealData.name) {
        const emoji = getMealEmoji(mealType, tier);
        elements.name.textContent = `${emoji} ${mealData.name}`;
    }
    
    // Update price
    if (elements.price && mealData.totalPrice) {
        elements.price.textContent = mealData.totalPrice;
    }
    
    // Update summary (use description or create from items)
    if (elements.summary) {
        let summary = mealData.description || '';
        if (!summary && mealData.items && Array.isArray(mealData.items)) {
            // Create a nice summary from items
            summary = mealData.items.slice(0, 3).map(item => item.item).join(', ');
            if (mealData.items.length > 3) summary += '...';
        }
        elements.summary.textContent = summary || 'Complete meal with balanced nutrition';
    }
    
    // Update detailed description/recipe
    if (elements.desc) {
        updateMealDescription(elements.desc, mealData);
    }
}

// Update the detailed meal description section
function updateMealDescription(descElement, mealData) {
    if (!descElement) {
        console.warn('⚠️ Description element is null');
        return;
    }
    
    if (!mealData) {
        console.warn('⚠️ Meal data is null');
        return;
    }
    
    console.log('🔄 Updating description for:', mealData.name);
    
    // Clear existing content
    descElement.innerHTML = '';
    descElement.classList.add('hidden'); // Start hidden
    
    // Create recipe content container
    const recipeContent = document.createElement('div');
    recipeContent.className = 'recipe-content';
    
    // Add items list if available
    if (mealData.items && Array.isArray(mealData.items)) {
        const itemsTitle = document.createElement('h5');
        itemsTitle.textContent = 'Complete Meal Includes 🍽️';
        recipeContent.appendChild(itemsTitle);
        
        const itemsList = document.createElement('ul');
        mealData.items.forEach(item => {
            const listItem = document.createElement('li');
            // FIX: Handle missing calories property
            const itemCalories = item.calories || 'N/A';
            listItem.innerHTML = `<strong>${item.portion}</strong> ${item.item} <span class="item-calories">(${itemCalories} cal)</span>`;
            itemsList.appendChild(listItem);
        });
        recipeContent.appendChild(itemsList);
    }
    
    // Add customizations if available
    if (mealData.customizations) {
        const customizationsTitle = document.createElement('h5');
        customizationsTitle.textContent = 'AI Customizations ✨';
        customizationsTitle.style.marginTop = '16px';
        customizationsTitle.style.color = '#059669';
        recipeContent.appendChild(customizationsTitle);
        
        const customizationsText = document.createElement('p');
        customizationsText.textContent = mealData.customizations;
        customizationsText.style.lineHeight = '1.5';
        customizationsText.style.padding = '8px 12px';
        customizationsText.style.background = '#f0fdf4';
        customizationsText.style.borderRadius = '6px';
        customizationsText.style.borderLeft = '4px solid #059669';
        recipeContent.appendChild(customizationsText);
    }
    
    // Add recipe if available
    if (mealData.recipe) {
        const recipeTitle = document.createElement('h5');
        recipeTitle.textContent = 'How to prepare 📝';
        recipeTitle.style.marginTop = '16px';
        recipeContent.appendChild(recipeTitle);
        
        const recipeText = document.createElement('p');
        recipeText.textContent = mealData.recipe;
        recipeText.style.lineHeight = '1.5';
        recipeContent.appendChild(recipeText);
    }
    
    // Add nutrition info if available
    if (mealData.totalCalories) {
        const nutritionInfo = document.createElement('p');
        nutritionInfo.innerHTML = `<strong>Total:</strong> ${mealData.totalCalories} calories | <strong>Price:</strong> ₹${mealData.totalPrice || 'N/A'}`;
        nutritionInfo.style.marginTop = '12px';
        nutritionInfo.style.padding = '8px 12px';
        nutritionInfo.style.background = '#f0f9ff';
        nutritionInfo.style.borderRadius = '6px';
        nutritionInfo.style.fontSize = '0.9rem';
        recipeContent.appendChild(nutritionInfo);
    }
    
    descElement.appendChild(recipeContent);
}

// Get appropriate emoji for meal type and tier
function getMealEmoji(mealType, tier) {
    const emojis = {
        breakfast: { basic: '🥣', premium: '🍳' },
        lunch: { basic: '🍛', premium: '🍽️' },
        dinner: { basic: '🍚', premium: '🥘' },
        snacks: { basic: '🍪', premium: '🧁' }
    };
    return emojis[mealType]?.[tier] || '🍽️';
}

// Update nutrition information display
function updateNutritionInfo(totalNutrition) {
    if (!totalNutrition) {
        console.warn('⚠️ No nutrition data to display');
        return;
    }
    
    console.log('📊 Updating nutrition display with:', totalNutrition);
    
    // Update total calories
    const caloriesElement = document.getElementById('total-calories');
    if (caloriesElement && totalNutrition.calories) {
        caloriesElement.textContent = totalNutrition.calories;
    }
    
    // Update macros - handle both string format (with 'g') and number format
    const proteinElement = document.getElementById('total-protein');
    const carbsElement = document.getElementById('total-carbs');  
    const fatsElement = document.getElementById('total-fats');
    
    if (proteinElement && totalNutrition.protein) {
        // Handle both "85g" format and 85 number format
        const proteinValue = typeof totalNutrition.protein === 'string' ? 
            totalNutrition.protein : 
            totalNutrition.protein + 'g';
        proteinElement.textContent = proteinValue;
    }
    
    if (carbsElement && totalNutrition.carbs) {
        const carbsValue = typeof totalNutrition.carbs === 'string' ? 
            totalNutrition.carbs : 
            totalNutrition.carbs + 'g';
        carbsElement.textContent = carbsValue;
    }
    
    if (fatsElement && totalNutrition.fats) {
        const fatsValue = typeof totalNutrition.fats === 'string' ? 
            totalNutrition.fats : 
            totalNutrition.fats + 'g';
        fatsElement.textContent = fatsValue;
    }
    
    console.log('✅ Nutrition info updated successfully');
}

// Legacy function for backward compatibility (now unused)
function generateMealPlan() {
    console.warn('⚠️ generateMealPlan() is deprecated - using displayMealPlan() instead');
    
    const { healthGoal, budget, state } = currentUserProfile;
    
    // Adjust meals based on location
    const localMeals = getLocalMeals(state);
    
    // Adjust portions based on health goal
    const nutritionMultiplier = getNutritionMultiplier(healthGoal);
    
    // Update meal names and descriptions
    updateMealContent(localMeals);
    
    // Update nutrition values
    updateNutritionValues(nutritionMultiplier);
    
    // Update prices based on budget
    updatePricing(budget);
}

// Get local meals based on state
function getLocalMeals(state) {
    const regionalMeals = {
        'maharashtra': {
            breakfast: { 
                basic: 'Kanda Poha with lemon and coriander', 
                better: 'Upma with vegetables and coconut chutney' 
            },
            lunch: { 
                basic: 'Varan Bhaat with simple ghee tadka', 
                better: 'Kolhapuri Chicken Curry with soft bhakri and salad' 
            },
            dinner: { 
                basic: 'Zunka Bhakri with green chilli thecha', 
                better: 'Puran Poli drizzled with warm ghee and a glass of milk' 
            }
        },
        'tamil nadu': {
            breakfast: { 
                basic: 'Soft Idli with sambar and coconut chutney', 
                better: 'Rava Dosa with onion filling and three chutneys' 
            },
            lunch: { 
                basic: 'Curd Rice with pickle and appalam', 
                better: 'Chettinad Chicken Curry with steamed rice and poriyal' 
            },
            dinner: { 
                basic: 'Rasam Rice with stir-fried vegetables', 
                better: 'Vegetable Uttapam with tomato chutney' 
            }
        },
        'west bengal': {
            breakfast: { 
                basic: 'Luchi with aloor dom', 
                better: 'Chirer Polao (beaten rice pulao) with tea' 
            },
            lunch: { 
                basic: 'Dal Bhaat with aloo bhaja', 
                better: 'Shorshe Ilish (hilsa in mustard gravy) with steamed rice' 
            },
            dinner: { 
                basic: 'Bhoger Khichuri with begun bhaja', 
                better: 'Chingri Malai Curry (prawn in coconut milk) with fragrant rice' 
            }
        },
        'punjab': {
            breakfast: { 
                basic: 'Aloo Paratha with curd and pickle', 
                better: 'Paneer Paratha with butter and lassi' 
            },
            lunch: { 
                basic: 'Rajma Chawal with onion salad', 
                better: 'Butter Chicken with garlic naan' 
            },
            dinner: { 
                basic: 'Dal Makhani with tandoori roti', 
                better: 'Palak Paneer with butter naan' 
            }
        }
    };
    return regionalMeals[state.toLowerCase()] || null;
}



// Get nutrition multiplier based on health goal
function getNutritionMultiplier(healthGoal) {
    switch(healthGoal) {
        case 'lose': return 0.85; // 15% reduction
        case 'gain': return 1.15; // 15% increase
        case 'maintain':
        default: return 1.0;
    }
}

// Update meal content with local meals
function updateMealContent(localMeals) {
    // Update breakfast
    document.getElementById('breakfast-basic-name').textContent = `🥣 ${localMeals.breakfast.basic}`;
    document.getElementById('breakfast-premium-name').textContent = `🍳 ${localMeals.breakfast.premium}`;
    
    // Update lunch
    document.getElementById('lunch-basic-name').textContent = `🍛 ${localMeals.lunch.basic}`;
    document.getElementById('lunch-premium-name').textContent = `🍽️ ${localMeals.lunch.better}`;
    
    // Update dinner
    document.getElementById('dinner-basic-name').textContent = `🍚 ${localMeals.dinner.basic}`;
    document.getElementById('dinner-premium-name').textContent = `🥘 ${localMeals.dinner.better}`;
    
    // Update snacks
    document.getElementById('snacks-basic-name').textContent = `🍪 ${localMeals.snacks.basic}`;
    document.getElementById('snacks-premium-name').textContent = `🧁 ${localMeals.snacks.better}`;
    
    // Update descriptions
    updateMealDescription(document.getElementById('breakfast-basic-desc'), localMeals.breakfast.basic);
    updateMealDescription(document.getElementById('breakfast-premium-desc'), localMeals.breakfast.premium);
    updateMealDescription(document.getElementById('lunch-basic-desc'), localMeals.lunch.basic);
    updateMealDescription(document.getElementById('lunch-premium-desc'), localMeals.lunch.better);
    updateMealDescription(document.getElementById('dinner-basic-desc'), localMeals.dinner.basic);
    updateMealDescription(document.getElementById('dinner-premium-desc'), localMeals.dinner.better);
    updateMealDescription(document.getElementById('snacks-basic-desc'), localMeals.snacks.basic);
    updateMealDescription(document.getElementById('snacks-premium-desc'), localMeals.snacks.better);
}

// Update nutrition values based on multiplier
function updateNutritionValues(multiplier) {
    const caloriesElement = document.getElementById('total-calories');
    const proteinElement = document.getElementById('total-protein');
    const carbsElement = document.getElementById('total-carbs');  
    const fatsElement = document.getElementById('total-fats');

    if (caloriesElement) {
        const currentCalories = parseInt(caloriesElement.textContent);
        caloriesElement.textContent = Math.round(currentCalories * multiplier);
    }

    if (proteinElement) {
        const currentProtein = parseInt(proteinElement.textContent);
        proteinElement.textContent = Math.round(currentProtein * multiplier);
    }

    if (carbsElement) {
        const currentCarbs = parseInt(carbsElement.textContent);
        carbsElement.textContent = Math.round(currentCarbs * multiplier);
    }

    if (fatsElement) {
        const currentFats = parseInt(fatsElement.textContent);
        fatsElement.textContent = Math.round(currentFats * multiplier);
    }
}

// Update pricing based on budget
function updatePricing(budget) {
    const breakfastBasicPrice = document.getElementById('breakfast-basic-price');
    const breakfastPremiumPrice = document.getElementById('breakfast-premium-price');
    const lunchBasicPrice = document.getElementById('lunch-basic-price');
    const lunchPremiumPrice = document.getElementById('lunch-premium-price');
    const dinnerBasicPrice = document.getElementById('dinner-basic-price');
    const dinnerPremiumPrice = document.getElementById('dinner-premium-price');
    const snacksBasicPrice = document.getElementById('snacks-basic-price');
    const snacksPremiumPrice = document.getElementById('snacks-premium-price');

    if (breakfastBasicPrice) {
        breakfastBasicPrice.textContent = `₹${Math.round(parseFloat(breakfastBasicPrice.textContent) * budget)}`;
    }
    if (breakfastPremiumPrice) {
        breakfastPremiumPrice.textContent = `₹${Math.round(parseFloat(breakfastPremiumPrice.textContent) * budget)}`;
    }
    if (lunchBasicPrice) {
        lunchBasicPrice.textContent = `₹${Math.round(parseFloat(lunchBasicPrice.textContent) * budget)}`;
    }
    if (lunchPremiumPrice) {
        lunchPremiumPrice.textContent = `₹${Math.round(parseFloat(lunchPremiumPrice.textContent) * budget)}`;
    }
    if (dinnerBasicPrice) {
        dinnerBasicPrice.textContent = `₹${Math.round(parseFloat(dinnerBasicPrice.textContent) * budget)}`;
    }
    if (dinnerPremiumPrice) {
        dinnerPremiumPrice.textContent = `₹${Math.round(parseFloat(dinnerPremiumPrice.textContent) * budget)}`;
    }
    if (snacksBasicPrice) {
        snacksBasicPrice.textContent = `₹${Math.round(parseFloat(snacksBasicPrice.textContent) * budget)}`;
    }
    if (snacksPremiumPrice) {
        snacksPremiumPrice.textContent = `₹${Math.round(parseFloat(snacksPremiumPrice.textContent) * budget)}`;
    }
}

// Add hover effects for interactive elements
function addHoverEffects() {
    const mealOptions = document.querySelectorAll('.meal-option');
    mealOptions.forEach(option => {
        option.addEventListener('mouseover', () => {
            option.style.transform = 'scale(1.05)';
            option.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)';
        });
        option.addEventListener('mouseout', () => {
            option.style.transform = 'scale(1)';
            option.style.boxShadow = 'none';
        });
    });

    const submitBtn = document.querySelector('button[type="submit"]');
    if (submitBtn) {
        submitBtn.addEventListener('mouseover', () => {
            submitBtn.style.transform = 'scale(1.05)';
            submitBtn.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)';
        });
        submitBtn.addEventListener('mouseout', () => {
            submitBtn.style.transform = 'scale(1)';
            submitBtn.style.boxShadow = 'none';
        });
    }
}

// Toggle meal description visibility
function toggleDescription(mealId) {
    console.log(`🔄 Toggling description for ${mealId}...`);
    
    const description = document.getElementById(`${mealId}-desc`);
    if (!description) {
        console.warn(`⚠️ Description element not found for ${mealId}`);
        return;
    }
    
    const button = description?.previousElementSibling;
    if (!button) {
        console.warn(`⚠️ Toggle button not found for ${mealId}`);
    }
    
    const arrow = button?.querySelector('.arrow');
    if (!arrow) {
        console.warn(`⚠️ Arrow element not found in button for ${mealId}`);
    }
    
    const isHidden = description.classList.contains('hidden');
    console.log(`📊 Current state for ${mealId}: ${isHidden ? 'hidden' : 'visible'}`);
    
    if (isHidden) {
        description.classList.remove('hidden');
        button?.classList.add('active');
        if (arrow) arrow.textContent = '↑';
        console.log(`✅ Showing description for ${mealId}`);
    } else {
        description.classList.add('hidden');
        button?.classList.remove('active');
        if (arrow) arrow.textContent = '↓';
        console.log(`✅ Hiding description for ${mealId}`);
    }
}

// Generate new meal plan
async function generateNew() {
    const button = event.target.closest('.action-btn');
    const originalText = button.innerHTML;
    button.innerHTML = '<span>🔄 Mixing things up...</span>';
    button.disabled = true;
    
    try {
        // Check if we have current user profile
        if (!currentUserProfile || !currentUserProfile.name) {
            alert('Please fill out the form first to generate meals! 😊');
            return;
        }
        
        console.log('🔄 Regenerating meal plan with current profile:', currentUserProfile);
        
        // Call API again with current user profile
        const mealPlanResponse = await callMealPlanAPI(currentUserProfile);
        
        if (mealPlanResponse.success) {
            // Display the new AI-generated meal plan
            displayMealPlan(mealPlanResponse.mealPlan, mealPlanResponse.totalNutrition);
            alert('Fresh meal ideas loaded! 🎉');
        } else {
            throw new Error(mealPlanResponse.message || 'Failed to generate new meal plan');
        }
        
    } catch (error) {
        console.error('Error regenerating meal plan:', error);
        alert('Oops! Something went wrong while generating new meals. Please try again! 😅');
    } finally {
        // Reset button
        button.innerHTML = originalText;
        button.disabled = false;
    }
}