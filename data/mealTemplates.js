// Comprehensive Meal Templates Database
// Template-based approach with proper meal appropriateness
// local meals (Option 1) + healthy alternatives (Option 2)
// Focus: West Bengal, Maharashtra, Punjab, Chennai
// Note: Nutrition data will be fetched from Spoonacular API

console.log('🍽️ Loading comprehensive meal templates database...');

const mealTemplates = {
  // MAHARASHTRA - Mumbai, Pune, Nagpur, Kolhapur, Nashik
  'maharashtra': {
    breakfast: [
      {
        id: 'mh_breakfast_001',
        name: 'Vada Pav Combo',
        region: 'maharashtra',
        mealType: 'breakfast',
        difficulty: 'easy',
        prepTime: 20,
        budget: 'low',
        healthGoals: ['maintain', 'gain'],
        dietaryTags: ['vegetarian', 'street_food'],
        seasons: ['all'],
        ageGroups: ['teens', 'adults'],
        
        option1: {
          name: 'Vada Pav Combo',
          description: 'Vada Pav + Green chutney + Masala Chai',
          items: [
            { item: 'Vada Pav', portion: '1 piece', calories: 350, price: 20 },
            { item: 'Green Chutney', portion: '2 tbsp', calories: 15, price: 5 },
            { item: 'Masala Chai', portion: '1 cup', calories: 0, price: 10 }
          ],
          totalCalories: 365,
          totalPrice: 35,
          recipe: '1. Make spiced potato balls and coat in gram flour batter. 2. Deep fry until golden. 3. Serve in pav bread with green chutney. 4. Brew masala chai with ginger and cardamom.'
        }
      },
      
      {
        id: 'mh_breakfast_002',
        name: 'Poha Combo',
        region: 'maharashtra',
        mealType: 'breakfast',
        difficulty: 'easy',
        prepTime: 15,
        budget: 'low',
        healthGoals: ['maintain', 'lose'],
        dietaryTags: ['vegetarian', 'light', 'gluten_free'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Poha Combo',
          description: '1 bowl Poha + Peanuts + Lemon + Masala Chai',
          items: [
            { item: 'Poha', portion: '1 bowl', calories: 280, price: 25 },
            { item: 'Peanuts', portion: '2 tbsp', calories: 80, price: 8 },
            { item: 'Lemon', portion: '1/2 piece', calories: 5, price: 2 },
            { item: 'Masala Chai', portion: '1 cup', calories: 0, price: 10 }
          ],
          totalCalories: 365,
          totalPrice: 45,
          recipe: '1. Soak poha in water for 5 minutes. 2. Sauté onions, curry leaves, and spices. 3. Add poha and cook for 5 minutes. 4. Garnish with peanuts, lemon, and coriander.'
        }
      }
    ],
    
    lunch: [
      {
        id: 'mh_lunch_001',
        name: 'Rice Dal Combo',
        region: 'maharashtra',
        mealType: 'lunch',
        difficulty: 'medium',
        prepTime: 45,
        budget: 'low',
        healthGoals: ['maintain', 'lose'],
        dietaryTags: ['vegetarian', 'balanced'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Rice Dal',
          description: '1 bowl Rice + 1 bowl Dal + Mixed vegetable curry + Pickle',
          items: [
            { item: 'Rice', portion: '1 bowl', calories: 200, price: 15 },
            { item: 'Dal', portion: '1 bowl', calories: 120, price: 20 },
            { item: 'Mixed Vegetable Curry', portion: '1 bowl', calories: 150, price: 25 },
            { item: 'Pickle', portion: '1 tbsp', calories: 15, price: 5 }
          ],
          totalCalories: 485,
          totalPrice: 65,
          recipe: '1. Cook rice until fluffy. 2. Prepare dal with spices and tempering. 3. Make mixed vegetable curry with seasonal vegetables. 4. Serve with pickle and papad.'
        }
      },
  
      {
        id: 'mh_lunch_002',
        name: 'Chicken Curry Combo',
        region: 'maharashtra',
        mealType: 'lunch',
        difficulty: 'medium',
        prepTime: 50,
        budget: 'medium',
        healthGoals: ['maintain', 'gain'],
        dietaryTags: ['non_vegetarian', 'protein_rich'],
        seasons: ['all'],
        ageGroups: ['adults'],
        
        option1: {
          name: 'Chicken Curry Combo',
          description: 'Chicken curry + 1 bowl Rice + Mixed vegetable curry + Raita',
          items: [
            { item: 'Chicken Curry', portion: '1 bowl', calories: 320, price: 60 },
            { item: 'Rice', portion: '1 bowl', calories: 200, price: 15 },
            { item: 'Mixed Vegetable Curry', portion: '1 bowl', calories: 150, price: 25 },
            { item: 'Raita', portion: '1 bowl', calories: 80, price: 15 }
          ],
          totalCalories: 750,
          totalPrice: 115,
          recipe: '1. Marinate chicken with spices and yogurt. 2. Cook chicken with onions, tomatoes, and spices. 3. Prepare rice and vegetable curry. 4. Serve with cooling raita.'
      
        }
      }
    ],
    
    dinner: [
      {
        id: 'mh_dinner_001',
        name: 'Roti Dal Combo',
        region: 'maharashtra',
        mealType: 'dinner',
        difficulty: 'medium',
        prepTime: 40,
        budget: 'low',
        healthGoals: ['maintain', 'lose'],
        dietaryTags: ['vegetarian', 'light'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Roti Dal',
          description: '2 Chapatis + 1 bowl Dal + Vegetable curry',
          items: [
            { item: 'Chapatis', portion: '2 pieces', calories: 160, price: 10 },
            { item: 'Dal', portion: '1 bowl', calories: 120, price: 20 },
            { item: 'Vegetable Curry', portion: '1 bowl', calories: 150, price: 25 }
          ],
          totalCalories: 430,
          totalPrice: 55,
          recipe: '1. Make whole wheat chapatis on tawa. 2. Prepare dal with spices and tempering. 3. Cook vegetable curry with minimal oil. 4. Serve hot with pickle.'
        }
      }
    ],
    
    snacks: [
      {
        id: 'mh_snacks_001',
        name: 'Tea Time Combo',
        region: 'maharashtra',
        mealType: 'snacks',
        difficulty: 'easy',
        prepTime: 10,
        budget: 'low',
        healthGoals: ['maintain'],
        dietaryTags: ['vegetarian'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Tea Biscuits',
          description: '1 cup Masala Chai + 2-3 Biscuits',
          items: [
            { item: 'Masala Chai', portion: '1 cup', calories: 0, price: 10 },
            { item: 'Biscuits', portion: '2-3 pieces', calories: 120, price: 15 }
          ],
          totalCalories: 120,
          totalPrice: 25,
          recipe: '1. Brew masala chai with ginger, cardamom, and milk. 2. Serve with store-bought biscuits or homemade cookies.'
        }
      }
    ]
  },

  // TAMIL NADU - South Indian specialties
  'tamil_nadu': {
    breakfast: [
      {
        id: 'tn_breakfast_001',
        name: 'Idli Combo',
        region: 'tamil_nadu',
        mealType: 'breakfast',
        difficulty: 'medium',
        prepTime: 30,
        budget: 'low',
        healthGoals: ['maintain', 'lose'],
        dietaryTags: ['vegetarian', 'gluten_free'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Idli Breakfast',
          description: '2 Idli + 1 bowl Sambar + Coconut chutney + Filter Coffee',
          items: [
            { item: 'Idli', portion: '2 pieces', calories: 120, price: 20 },
            { item: 'Sambar', portion: '1 bowl', calories: 80, price: 15 },
            { item: 'Coconut Chutney', portion: '2 tbsp', calories: 40, price: 10 },
            { item: 'Filter Coffee', portion: '1 cup', calories: 0, price: 12 }
          ],
          totalCalories: 240,
          totalPrice: 57,
          recipe: '1. Steam idli for 10-12 minutes until fluffy. 2. Prepare sambar with vegetables and tamarind. 3. Make coconut chutney with coconut, green chilies, and tempering. 4. Brew filter coffee with milk and sugar.'
        }
      },
      {
        id: 'tn_breakfast_002',
        name: 'Chicken Dosa Combo',
        region: 'tamil_nadu',
        mealType: 'breakfast',
        difficulty: 'medium',
        prepTime: 25,
        budget: 'medium',
        healthGoals: ['gain', 'maintain'],
        dietaryTags: ['non_vegetarian', 'protein_rich'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Chicken Dosa',
          description: '1 Chicken Dosa + Coconut chutney + Filter Coffee',
          items: [
            { item: 'Chicken Dosa', portion: '1 large', calories: 350, price: 45 },
            { item: 'Coconut Chutney', portion: '2 tbsp', calories: 40, price: 10 },
            { item: 'Filter Coffee', portion: '1 cup', calories: 0, price: 12 }
          ],
          totalCalories: 390,
          totalPrice: 67,
          recipe: '1. Make dosa batter with rice and urad dal. 2. Prepare spiced chicken filling. 3. Make dosa and add filling. 4. Serve with coconut chutney and filter coffee.'
        }
      }
    ],
    
    lunch: [
      {
        id: 'tn_lunch_001',
        name: 'Rice Sambar Combo',
        region: 'tamil_nadu',
        mealType: 'lunch',
        difficulty: 'medium',
        prepTime: 45,
        budget: 'low',
        healthGoals: ['maintain', 'lose'],
        dietaryTags: ['vegetarian', 'balanced'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Rice Sambar',
          description: '1 bowl Rice + 1 bowl Sambar + Vegetable curry + Pickle + Papad',
          items: [
            { item: 'Rice', portion: '1 bowl', calories: 200, price: 15 },
            { item: 'Sambar', portion: '1 bowl', calories: 80, price: 15 },
            { item: 'Vegetable Curry', portion: '1 bowl', calories: 150, price: 25 },
            { item: 'Pickle', portion: '1 tbsp', calories: 15, price: 5 },
            { item: 'Papad', portion: '1 piece', calories: 25, price: 3 }
          ],
          totalCalories: 470,
          totalPrice: 63,
          recipe: '1. Cook rice until fluffy. 2. Prepare sambar with vegetables and tamarind. 3. Make vegetable curry with seasonal vegetables. 4. Serve with pickle and roasted papad.'
        }
      },
      {
        id: 'tn_lunch_002',
        name: 'Fish Curry Combo',
        region: 'tamil_nadu',
        mealType: 'lunch',
        difficulty: 'medium',
        prepTime: 40,
        budget: 'medium',
        healthGoals: ['gain', 'maintain'],
        dietaryTags: ['non_vegetarian', 'protein_rich'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Fish Curry Rice',
          description: '1 bowl Rice + Fish curry + Vegetable poriyal + Appalam',
          items: [
            { item: 'Rice', portion: '1 bowl', calories: 200, price: 15 },
            { item: 'Fish Curry', portion: '2 pieces', calories: 280, price: 60 },
            { item: 'Vegetable Poriyal', portion: '1 bowl', calories: 120, price: 25 },
            { item: 'Appalam', portion: '1 piece', calories: 35, price: 5 }
          ],
          totalCalories: 635,
          totalPrice: 105,
          recipe: '1. Cook rice until fluffy. 2. Prepare fish curry with coconut and tamarind. 3. Make vegetable poriyal. 4. Serve with crispy appalam.'
        }
      }
    ],
    
    dinner: [
      {
        id: 'tn_dinner_001',
        name: 'Roti Dal Combo',
        region: 'tamil_nadu',
        mealType: 'dinner',
        difficulty: 'medium',
        prepTime: 40,
        budget: 'low',
        healthGoals: ['maintain', 'lose'],
        dietaryTags: ['vegetarian', 'light'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Roti Dal',
          description: '2 Chapatis + 1 bowl Dal + Vegetable curry',
          items: [
            { item: 'Chapatis', portion: '2 pieces', calories: 160, price: 10 },
            { item: 'Dal', portion: '1 bowl', calories: 120, price: 20 },
            { item: 'Vegetable Curry', portion: '1 bowl', calories: 150, price: 25 }
          ],
          totalCalories: 430,
          totalPrice: 55,
          recipe: '1. Make whole wheat chapatis on tawa. 2. Prepare dal with spices and tempering. 3. Cook vegetable curry with minimal oil. 4. Serve hot with pickle.'
        }
      
      },
      {
        id: 'tn_dinner_002',
        name: 'Chicken Biryani Combo',
        region: 'tamil_nadu',
        mealType: 'dinner',
        difficulty: 'medium',
        prepTime: 45,
        budget: 'medium',
        healthGoals: ['gain', 'maintain'],
        dietaryTags: ['non_vegetarian', 'protein_rich'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Chicken Biryani',
          description: '1 bowl Chicken Biryani + Raita + Onion salad',
          items: [
            { item: 'Chicken Biryani', portion: '1 bowl', calories: 550, price: 80 },
            { item: 'Raita', portion: '1 bowl', calories: 80, price: 15 },
            { item: 'Onion Salad', portion: '1 plate', calories: 30, price: 5 }
          ],
          totalCalories: 660,
          totalPrice: 100,
          recipe: '1. Cook biryani rice with aromatic spices. 2. Layer with marinated chicken. 3. Dum cook until done. 4. Serve with raita and onion salad.'
        }
      }
    ],
    
    snacks: [
      {
        id: 'tn_snacks_001',
        name: 'Tea Time Combo',
        region: 'tamil_nadu',
        mealType: 'snacks',
        difficulty: 'easy',
        prepTime: 10,
        budget: 'low',
        healthGoals: ['maintain'],
        dietaryTags: ['vegetarian'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Tea Biscuits',
          description: '1 cup Filter Coffee + 2-3 Biscuits',
          items: [
            { item: 'Filter Coffee', portion: '1 cup', calories: 0, price: 12 },
            { item: 'Biscuits', portion: '2-3 pieces', calories: 120, price: 15 }
          ],
          totalCalories: 120,
          totalPrice: 27,
          recipe: '1. Brew filter coffee with milk and sugar. 2. Serve with store-bought biscuits or homemade cookies.'
        }
        
        
      },
      {
        id: 'tn_snacks_002',
        name: 'Chicken 65 Combo',
        region: 'tamil_nadu',
        mealType: 'snacks',
        difficulty: 'medium',
        prepTime: 30,
        budget: 'medium',
        healthGoals: ['gain', 'maintain'],
        dietaryTags: ['non_vegetarian', 'protein_rich'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Chicken 65',
          description: 'Spicy Chicken 65 + Mint chutney + Onion rings',
          items: [
            { item: 'Chicken 65', portion: '8 pieces', calories: 320, price: 60 },
            { item: 'Mint Chutney', portion: '2 tbsp', calories: 25, price: 10 },
            { item: 'Onion Rings', portion: '4-5 rings', calories: 15, price: 5 }
          ],
          totalCalories: 360,
          totalPrice: 75,
          recipe: '1. Marinate chicken with spices and deep fry. 2. Prepare mint chutney. 3. Serve hot with onion rings.'
        }
      }
    ]
  },

  // PUNJAB - Punjabi cuisine
  'punjab': {
    breakfast: [
      {
        id: 'pb_breakfast_001',
        name: 'Paratha Combo',
        region: 'punjab',
        mealType: 'breakfast',
        difficulty: 'medium',
        prepTime: 25,
        budget: 'low',
        healthGoals: ['maintain', 'gain'],
        dietaryTags: ['vegetarian', 'traditional'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Paratha Breakfast',
          description: '2 Parathas + 1 bowl Dal + Pickle + Masala Chai',
          items: [
            { item: 'Parathas', portion: '2 pieces', calories: 300, price: 15 },
            { item: 'Dal', portion: '1 bowl', calories: 120, price: 20 },
            { item: 'Pickle', portion: '1 tbsp', calories: 15, price: 5 },
            { item: 'Masala Chai', portion: '1 cup', calories: 0, price: 10 }
          ],
          totalCalories: 435,
          totalPrice: 50,
          recipe: '1. Make stuffed parathas with potato or paneer filling. 2. Prepare dal with spices and tempering. 3. Serve with pickle and masala chai.'
        }
        
      },
      {
        id: 'pb_breakfast_002',
        name: 'Chole Kulcha Combo',
        region: 'punjab',
        mealType: 'breakfast',
        difficulty: 'medium',
        prepTime: 30,
        budget: 'medium',
        healthGoals: ['gain'],
        dietaryTags: ['vegetarian', 'traditional'],
        seasons: ['all'],
        ageGroups: ['teen', 'adult'],
  
        option1: {
          name: 'Chole Kulcha',
          description: '2 Kulchas + 1 bowl Chole + Onion salad + Lassi',
          items: [
            { item: 'Kulcha', portion: '2 pieces', calories: 280, price: 20 },
            { item: 'Chole', portion: '1 bowl', calories: 180, price: 30 },
            { item: 'Onion Salad', portion: '1 plate', calories: 25, price: 5 },
            { item: 'Lassi', portion: '1 glass', calories: 150, price: 20 }
          ],
          totalCalories: 635,
          totalPrice: 75,
          recipe: '1. Make kulchas on tawa or oven. 2. Prepare spicy chole curry. 3. Serve with onion salad and chilled lassi.'
        
        }
      },
  
      {
        id: 'pb_breakfast_003',
        name: 'Stuffed Bread Combo',
        region: 'punjab',
        mealType: 'breakfast',
        difficulty: 'easy',
        prepTime: 20,
        budget: 'low',
        healthGoals: ['maintain'],
        dietaryTags: ['vegetarian'],
        seasons: ['winter', 'monsoon'],
        ageGroups: ['all'],
  
        option1: {
          name: 'Bread Pakora',
          description: '2 Bread pakoras + Green chutney + Chai',
          items: [
            { item: 'Bread Pakora', portion: '2 pieces', calories: 360, price: 25 },
            { item: 'Green Chutney', portion: '2 tbsp', calories: 25, price: 10 },
            { item: 'Chai', portion: '1 cup', calories: 80, price: 8 }
          ],
          totalCalories: 465,
          totalPrice: 43,
          recipe: '1. Stuff bread with potato masala. 2. Dip in gram flour batter and deep fry. 3. Serve hot with chutney and chai.'
        
        }
      },
      {
        id: 'pb_breakfast_004',
        name: 'Classic Aloo Paratha Thali',
        region: 'punjab',
        mealType: 'breakfast',
        difficulty: 'medium',
        prepTime: 30,
        budget: 'low',
        healthGoals: ['gain', 'maintain'],
        dietaryTags: ['vegetarian', 'staple', 'comfort_food'],
        seasons: ['winter', 'all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Aloo Paratha with Curd',
          description: 'The quintessential Punjabi breakfast: 2 homemade Aloo Parathas + A dollop of white butter + Curd + Pickle.',
          items: [
            { item: 'Aloo Paratha', portion: '2 pieces', calories: 500, price: 40 },
            { item: 'White Butter (Makkhan)', portion: '1 tbsp', calories: 100, price: 10 },
            { item: 'Curd (Dahi)', portion: '1 bowl', calories: 90, price: 15 },
            { item: 'Pickle (Achaar)', portion: '1 tbsp', calories: 30, price: 5 }
          ],
          totalCalories: 720,
          totalPrice: 70,
          recipe: '1. Knead whole wheat dough. 2. Stuff with a spiced mashed potato filling. 3. Roll out and cook on a hot tawa (griddle) with ghee or oil until golden brown and crisp. 4. Serve with fresh curd, butter, and pickle.'
        }
      },
      {
        id: 'pb_breakfast_005',
        name: 'Hearty Chole Bhature',
        region: 'punjab',
        mealType: 'breakfast',
        difficulty: 'hard',
        prepTime: 45,
        budget: 'medium',
        healthGoals: ['gain'],
        dietaryTags: ['vegetarian', 'festive'],
        seasons: ['all'],
        ageGroups: ['teens', 'adults'],
        
        option1: {
          name: 'Chole Bhature Platter',
          description: 'A popular weekend breakfast: 2 fluffy Bhaturas + Pindi Chole + Onion salad.',
          items: [
            { item: 'Bhatura', portion: '2 pieces', calories: 550, price: 30 },
            { item: 'Pindi Chole', portion: '1 bowl', calories: 250, price: 40 },
            { item: 'Onion Salad & Pickle', portion: '1 serving', calories: 30, price: 10 }
          ],
          totalCalories: 830,
          totalPrice: 80,
          recipe: '1. Prepare a spicy, tangy chickpea curry (chole), often dark in color. 2. Make a dough from refined flour (maida) and yogurt, let it ferment. 3. Roll out and deep fry the dough to make fluffy bhaturas. 4. Serve hot with chole and sliced onions.'
        }
      },
      {
        id: 'pb_breakfast_006',
        name: 'Stuffed Bread Pakora Combo',
        region: 'punjab',
        mealType: 'breakfast',
        difficulty: 'easy',
        prepTime: 20,
        budget: 'low',
        healthGoals: ['maintain', 'gain'],
        dietaryTags: ['vegetarian', 'street_food'],
        seasons: ['winter', 'monsoon'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Bread Pakora with Chai',
          description: 'A popular rainy day snack: 2 Bread pakoras + Green chutney + Masala Chai.',
          items: [
            { item: 'Bread Pakora', portion: '2 pieces', calories: 380, price: 30 },
            { item: 'Green Chutney', portion: '2 tbsp', calories: 25, price: 0 },
            { item: 'Masala Chai', portion: '1 cup', calories: 80, price: 10 }
          ],
          totalCalories: 485,
          totalPrice: 40,
          recipe: '1. Make a savory mashed potato filling and stuff it between two bread slices. 2. Dip the sandwich in a spiced gram flour (besan) batter. 3. Deep fry until golden and crisp. 4. Serve hot with mint-coriander chutney and tea.'
        }
      },
      {
        id: 'pb_breakfast_007',
        name: 'Poori Aloo Sabji',
        region: 'punjab',
        mealType: 'breakfast',
        difficulty: 'medium',
        prepTime: 25,
        budget: 'low',
        healthGoals: ['gain'],
        dietaryTags: ['vegetarian'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Poori with Aloo Sabji',
          description: 'A simple yet delicious meal of 4-5 hot Pooris served with a tangy potato curry.',
          items: [
            { item: 'Poori', portion: '5 pieces', calories: 450, price: 25 },
            { item: 'Aloo ki Sabji', portion: '1 bowl', calories: 180, price: 20 }
          ],
          totalCalories: 630,
          totalPrice: 45,
          recipe: '1. Prepare a simple, slightly tangy potato curry with tomatoes and basic spices. 2. Knead a firm dough from whole wheat flour, roll into small discs. 3. Deep fry the discs in hot oil until they puff up. 4. Serve the hot pooris with the potato curry.'
        }
      },
      {
        id: 'pb_breakfast_008',
        name: 'Healthy Besan Cheela',
        region: 'punjab',
        mealType: 'breakfast',
        difficulty: 'easy',
        prepTime: 15,
        budget: 'low',
        healthGoals: ['lose', 'maintain', 'high_protein'],
        dietaryTags: ['vegetarian', 'healthy', 'gluten-free'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Besan da Cheela',
          description: 'A quick and nutritious savory pancake made from gram flour, served with curd.',
          items: [
            { item: 'Besan Cheela', portion: '2 pieces', calories: 280, price: 30 },
            { item: 'Curd (Dahi)', portion: '1 small bowl', calories: 60, price: 10 }
          ],
          totalCalories: 340,
          totalPrice: 40,
          recipe: '1. Make a smooth batter with gram flour (besan), water, salt, and spices. 2. Add finely chopped onions, tomatoes, and coriander. 3. Pour a ladleful of batter on a hot tawa and spread like a pancake. 4. Cook on both sides with a little oil until golden. Serve with curd or chutney.'
        }
      },
      {
        id: 'pb_breakfast_009',
        name: 'Paneer Bhurji Combo',
        region: 'punjab',
        mealType: 'breakfast',
        difficulty: 'easy',
        prepTime: 15,
        budget: 'medium',
        healthGoals: ['high_protein', 'gain', 'maintain'],
        dietaryTags: ['vegetarian', 'protein_rich'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Paneer Bhurji with Roti',
          description: 'A high-protein breakfast of scrambled cottage cheese (paneer) with onions and tomatoes, served with 2 rotis.',
          items: [
            { item: 'Paneer Bhurji', portion: '1 bowl', calories: 250, price: 50 },
            { item: 'Tawa Roti', portion: '2 pieces', calories: 160, price: 10 }
          ],
          totalCalories: 410,
          totalPrice: 60,
          recipe: '1. Heat oil, sauté chopped onions, ginger, and green chilies. 2. Add chopped tomatoes and spices like turmeric and red chili powder. 3. Add crumbled paneer and cook for 3-4 minutes. 4. Garnish with fresh coriander and serve with hot rotis or bread.'
        }
      }
    ],
    
    
    lunch: [
      {
        id: 'pb_lunch_001',
        name: 'Rice Dal Combo',
        region: 'punjab',
        mealType: 'lunch',
        difficulty: 'medium',
        prepTime: 45,
        budget: 'low',
        healthGoals: ['maintain', 'gain'],
        dietaryTags: ['vegetarian', 'balanced'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Rice Dal',
          description: '1 bowl Rice + 1 bowl Dal + Mixed vegetable curry + Pickle',
          items: [
            { item: 'Rice', portion: '1 bowl', calories: 200, price: 15 },
            { item: 'Dal', portion: '1 bowl', calories: 120, price: 20 },
            { item: 'Mixed Vegetable Curry', portion: '1 bowl', calories: 150, price: 25 },
            { item: 'Pickle', portion: '1 tbsp', calories: 15, price: 5 }
          ],
          totalCalories: 485,
          totalPrice: 65,
          recipe: '1. Cook rice until fluffy. 2. Prepare dal with spices and tempering. 3. Make mixed vegetable curry with seasonal vegetables. 4. Serve with pickle and papad.'
          
          
        }
      },
      {
        id: 'pb_lunch_002',
        name: 'Rajma Chawal Combo',
        region: 'punjab',
        mealType: 'lunch',
        difficulty: 'medium',
        prepTime: 50,
        budget: 'medium',
        healthGoals: ['gain', 'maintain'],
        dietaryTags: ['vegetarian', 'traditional'],
        seasons: ['all'],
        ageGroups: ['all'],
  
        option1: {
          name: 'Rajma Chawal',
          description: 'Steamed rice + Rajma curry + Salad + Papad',
          items: [
            { item: 'Rice', portion: '1 bowl', calories: 200, price: 15 },
            { item: 'Rajma Curry', portion: '1 bowl', calories: 250, price: 30 },
            { item: 'Salad', portion: '1 plate', calories: 30, price: 10 },
            { item: 'Papad', portion: '1 piece', calories: 40, price: 5 }
          ],
          totalCalories: 520,
          totalPrice: 60,
          recipe: '1. Pressure cook rajma beans. 2. Prepare curry base with onion, tomato, spices. 3. Serve with steamed rice, salad, and papad.'
        
        }
      },
  
      {
        id: 'pb_lunch_003',
        name: 'Makki Saag Combo',
        region: 'punjab',
        mealType: 'lunch',
        difficulty: 'hard',
        prepTime: 60,
        budget: 'medium',
        healthGoals: ['gain'],
        dietaryTags: ['vegetarian', 'seasonal'],
        seasons: ['winter'],
        ageGroups: ['adult'],
  
        option1: {
          name: 'Sarson da Saag with Makki Roti',
          description: '2 Makki rotis + Sarson da saag + White butter + Gur',
          items: [
            { item: 'Makki Roti', portion: '2 pieces', calories: 320, price: 20 },
            { item: 'Sarson da Saag', portion: '1 bowl', calories: 180, price: 30 },
            { item: 'White Butter', portion: '1 tbsp', calories: 100, price: 15 },
            { item: 'Gur (jaggery)', portion: '20g', calories: 60, price: 5 }
          ],
          totalCalories: 660,
          totalPrice: 70,
          recipe: '1. Prepare saag from mustard leaves, spinach, and bathua. 2. Make makki rotis. 3. Serve with butter and jaggery.'
        
        }
      },
      {
        id: 'pb_lunch_004',
        name: 'Creamy Dal Makhani Thali',
        region: 'punjab',
        mealType: 'lunch',
        difficulty: 'hard',
        prepTime: 120,
        budget: 'medium',
        healthGoals: ['gain'],
        dietaryTags: ['vegetarian', 'rich', 'famous_dish'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Dal Makhani with Lachha Paratha',
          description: 'A rich and creamy dal made with black lentils and kidney beans, served with a layered paratha.',
          items: [
            { item: 'Dal Makhani', portion: '1 bowl', calories: 400, price: 80 },
            { item: 'Lachha Paratha', portion: '1 piece', calories: 250, price: 30 },
            { item: 'Jeera Rice', portion: '1/2 bowl', calories: 150, price: 20 }
          ],
          totalCalories: 800,
          totalPrice: 130,
          recipe: '1. Slow cook whole black lentils (urad dal) and kidney beans for several hours. 2. Finish with a rich tempering of butter, tomato puree, ginger-garlic, and spices. 3. Stir in cream before serving. 4. Serve with a multi-layered Lachha Paratha and cumin-tempered rice.'
        }
      },
      {
        id: 'pb_lunch_005',
        name: 'Punjabi Kadhi Chawal',
        region: 'punjab',
        mealType: 'lunch',
        difficulty: 'medium',
        prepTime: 40,
        budget: 'low',
        healthGoals: ['maintain'],
        dietaryTags: ['vegetarian', 'comfort_food', 'probiotic'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Kadhi Pakora with Rice',
          description: 'A tangy yogurt-based curry with gram flour fritters (pakoras), served with steamed rice.',
          items: [
            { item: 'Kadhi Pakora', portion: '1 large bowl', calories: 300, price: 35 },
            { item: 'Steamed Rice', portion: '1 plate', calories: 250, price: 20 },
            { item: 'Papad', portion: '1 piece', calories: 40, price: 5 }
          ],
          totalCalories: 590,
          totalPrice: 60,
          recipe: '1. Make small fritters (pakoras) from a spiced gram flour batter. 2. Prepare a curry by simmering a mix of sour yogurt (dahi) and gram flour (besan). 3. Temper with spices like fenugreek seeds and red chilies. 4. Add the pakoras to the kadhi and serve with rice.'
        }
      },
      {
        id: 'pb_lunch_006',
        name: 'Winter Special Saag & Roti',
        region: 'punjab',
        mealType: 'lunch',
        difficulty: 'hard',
        prepTime: 90,
        budget: 'medium',
        healthGoals: ['maintain', 'gain'],
        dietaryTags: ['vegetarian', 'traditional', 'healthy'],
        seasons: ['winter'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Sarson da Saag te Makki di Roti',
          description: 'The legendary winter meal: Mustard greens curry + 2 Maize flour flatbreads + White Butter + Jaggery.',
          items: [
            { item: 'Sarson da Saag', portion: '1 bowl', calories: 250, price: 60 },
            { item: 'Makki di Roti', portion: '2 pieces', calories: 280, price: 30 },
            { item: 'White Butter & Gur (Jaggery)', portion: '1 serving', calories: 150, price: 15 }
          ],
          totalCalories: 680,
          totalPrice: 105,
          recipe: '1. Slow cook a blend of mustard greens (sarson), spinach (palak), and bathua until very soft. 2. Mash and temper with ghee, onion, garlic, and ginger. 3. Prepare flatbreads (roti) from maize flour. 4. Serve the hot saag with makki di roti, a dollop of white butter, and a piece of jaggery.'
        }
      },
      {
        id: 'pb_lunch_007',
        name: 'Homestyle Chicken Curry Thali',
        region: 'punjab',
        mealType: 'lunch',
        difficulty: 'medium',
        prepTime: 50,
        budget: 'medium',
        healthGoals: ['gain', 'high_protein'],
        dietaryTags: ['non-vegetarian', 'staple'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Kukkad di Tari with Roti',
          description: 'A simple, homestyle Punjabi chicken curry with a thin, flavourful gravy, served with Tandoori Roti.',
          items: [
            { item: 'Punjabi Chicken Curry', portion: '2 pieces', calories: 380, price: 90 },
            { item: 'Tandoori Roti', portion: '2 pieces', calories: 200, price: 20 },
            { item: 'Sirke wala Pyaaz (Vinegar Onion)', portion: '1 serving', calories: 20, price: 10 }
          ],
          totalCalories: 600,
          totalPrice: 120,
          recipe: '1. Sauté whole spices, onions, and ginger-garlic paste. 2. Add tomatoes and powdered spices, then brown the chicken pieces in this masala. 3. Add water and pressure cook until the chicken is tender. 4. Garnish with garam masala and coriander. Serve with roti and vinegar-soaked onions.'
        }
      },
      
    ],
    
    dinner: [
      {
        id: 'pb_dinner_001',
        name: 'Roti Dal Combo',
        region: 'punjab',
        mealType: 'dinner',
        difficulty: 'medium',
        prepTime: 40,
        budget: 'low',
        healthGoals: ['maintain', 'lose'],
        dietaryTags: ['vegetarian', 'light'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Roti Dal',
          description: '2 Chapatis + 1 bowl Dal + Vegetable curry',
          items: [
            { item: 'Chapatis', portion: '2 pieces', calories: 160, price: 10 },
            { item: 'Dal', portion: '1 bowl', calories: 120, price: 20 },
            { item: 'Vegetable Curry', portion: '1 bowl', calories: 150, price: 25 }
          ],
          totalCalories: 430,
          totalPrice: 55,
          recipe: '1. Make whole wheat chapatis on tawa. 2. Prepare dal with spices and tempering. 3. Cook vegetable curry with minimal oil. 4. Serve hot with pickle.'
        
        
          
        }
      },
      {
        id: 'pb_dinner_002',
        name: 'Paneer Roti Combo',
        region: 'punjab',
        mealType: 'dinner',
        difficulty: 'medium',
        prepTime: 40,
        budget: 'medium',
        healthGoals: ['gain'],
        dietaryTags: ['vegetarian', 'traditional'],
        seasons: ['all'],
        ageGroups: ['all'],
  
        option1: {
          name: 'Paneer Curry with Roti',
          description: '2 Rotis + Paneer curry + Cucumber salad',
          items: [
            { item: 'Rotis', portion: '2 pieces', calories: 160, price: 10 },
            { item: 'Paneer Curry', portion: '1 bowl', calories: 250, price: 35 },
            { item: 'Cucumber Salad', portion: '1 plate', calories: 20, price: 10 }
          ],
          totalCalories: 430,
          totalPrice: 55,
          recipe: '1. Prepare paneer curry with onion-tomato gravy. 2. Serve with hot rotis and cucumber salad.'
        
        }
      },
      {
        id: 'pb_dinner_003',
        name: 'Light Khichdi Combo',
        region: 'punjab',
        mealType: 'dinner',
        difficulty: 'easy',
        prepTime: 30,
        budget: 'low',
        healthGoals: ['lose', 'maintain'],
        dietaryTags: ['vegetarian', 'light'],
        seasons: ['all'],
        ageGroups: ['senior', 'adult'],
  
        option1: {
          name: 'Moong Dal Khichdi',
          description: '1 bowl moong dal khichdi + Curd + Pickle',
          items: [
            { item: 'Moong Dal Khichdi', portion: '1 bowl', calories: 250, price: 20 },
            { item: 'Curd', portion: '1 cup', calories: 100, price: 15 },
            { item: 'Pickle', portion: '1 tsp', calories: 10, price: 5 }
          ],
          totalCalories: 360,
          totalPrice: 40,
          recipe: '1. Pressure cook moong dal and rice with spices. 2. Serve hot with curd and pickle.'
        
        
        }
      },{
        id: 'pb_dinner_004',
        name: 'Everyday Dal Roti',
        region: 'punjab',
        mealType: 'dinner',
        difficulty: 'easy',
        prepTime: 25,
        budget: 'low',
        healthGoals: ['maintain', 'lose'],
        dietaryTags: ['vegetarian', 'staple', 'healthy'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Dal Tadka with Roti',
          description: 'The most common Punjabi dinner: 3 fresh Rotis + a bowl of Yellow Dal with tempering + Salad.',
          items: [
            { item: 'Tawa Roti / Phulka', portion: '3 pieces', calories: 240, price: 15 },
            { item: 'Dal Tadka (Yellow Lentil)', portion: '1 bowl', calories: 180, price: 30 },
            { item: 'Salad', portion: '1 serving', calories: 20, price: 10 }
          ],
          totalCalories: 440,
          totalPrice: 55,
          recipe: '1. Cook yellow lentils (Toor or Moong Dal) until soft. 2. Prepare a tempering (tadka) by frying cumin seeds, chopped garlic, onions, and dried red chilies in ghee. 3. Pour the hot tempering over the dal. 4. Serve with fresh, hot rotis and a side of sliced onion and cucumber.'
        }
      },
      {
        id: 'pb_dinner_005',
        name: 'Seasonal Sabzi Roti',
        region: 'punjab',
        mealType: 'dinner',
        difficulty: 'easy',
        prepTime: 30,
        budget: 'low',
        healthGoals: ['maintain', 'lose'],
        dietaryTags: ['vegetarian', 'vegan', 'healthy'],
        seasons: ['winter', 'all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Aloo Gobi with Roti',
          description: 'A simple and hearty dinner of a dry potato and cauliflower curry served with 3 Rotis and Curd.',
          items: [
            { item: 'Aloo Gobi Sabzi', portion: '1 bowl', calories: 200, price: 30 },
            { item: 'Roti', portion: '3 pieces', calories: 240, price: 15 },
            { item: 'Curd (Dahi)', portion: '1 small bowl', calories: 60, price: 10 }
          ],
          totalCalories: 500,
          totalPrice: 55,
          recipe: '1. Sauté potato and cauliflower florets in oil with cumin seeds and onions. 2. Add ginger-garlic paste, tomatoes, and powdered spices like turmeric and coriander. 3. Cover and cook until the vegetables are tender. 4. Garnish with fresh coriander and serve with hot rotis.'
        }
      },
      {
        id: 'pb_dinner_006',
        name: 'Light Khichdi Combo',
        region: 'punjab',
        mealType: 'dinner',
        difficulty: 'easy',
        prepTime: 30,
        budget: 'low',
        healthGoals: ['lose', 'maintain', 'digestive_health'],
        dietaryTags: ['vegetarian', 'light', 'gluten-free'],
        seasons: ['all'],
        ageGroups: ['senior', 'adult', 'children'],
        
        option1: {
          name: 'Moong Dal Khichdi',
          description: 'A light and easily digestible one-pot meal: 1 bowl moong dal khichdi + Curd + Pickle.',
          items: [
            { item: 'Moong Dal Khichdi', portion: '1 bowl', calories: 250, price: 30 },
            { item: 'Curd', portion: '1 cup', calories: 100, price: 15 },
            { item: 'Pickle', portion: '1 tsp', calories: 10, price: 5 }
          ],
          totalCalories: 360,
          totalPrice: 50,
          recipe: '1. Pressure cook rice and yellow moong dal together with turmeric and salt until soft and mushy. 2. Prepare a simple tempering of ghee and cumin seeds to pour on top. 3. Serve hot with a bowl of plain curd and a side of pickle.'
        }
      },
      {
        id: 'pb_dinner_007',
        name: 'Homestyle Chicken Roti',
        region: 'punjab',
        mealType: 'dinner',
        difficulty: 'medium',
        prepTime: 40,
        budget: 'medium',
        healthGoals: ['gain', 'high_protein'],
        dietaryTags: ['non-vegetarian', 'staple'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Chicken Tari with Roti',
          description: 'A simple, light chicken curry with a flavourful gravy, perfect for dinner with 3 Rotis.',
          items: [
            { item: 'Homestyle Chicken Curry', portion: '2 pieces', calories: 350, price: 80 },
            { item: 'Roti', portion: '3 pieces', calories: 240, price: 15 }
          ],
          totalCalories: 590,
          totalPrice: 95,
          recipe: '1. Prepare a base gravy with sautéed onions, ginger-garlic paste, and tomatoes. 2. Add chicken pieces and powdered spices, and cook for a few minutes. 3. Add water to form a relatively thin gravy (tari) and cook until the chicken is tender. 4. Serve hot with fresh tawa rotis.'
        }
      },
      {
        id: 'pb_dinner_008',
        name: 'Smoky Baingan Bharta Meal',
        region: 'punjab',
        mealType: 'dinner',
        difficulty: 'medium',
        prepTime: 35,
        budget: 'low',
        healthGoals: ['maintain', 'lose'],
        dietaryTags: ['vegetarian', 'vegan', 'healthy'],
        seasons: ['winter'],
        ageGroups: ['adults'],
        
        option1: {
          name: 'Baingan da Bharta te Roti',
          description: 'A flavourful dish of fire-roasted and mashed eggplant, cooked with spices, served with Rotis.',
          items: [
            { item: 'Baingan Bharta', portion: '1 bowl', calories: 180, price: 35 },
            { item: 'Roti', portion: '3 pieces', calories: 240, price: 15 }
          ],
          totalCalories: 420,
          totalPrice: 50,
          recipe: '1. Roast a large eggplant over an open flame until the skin is charred and the inside is soft. 2. Peel the skin and mash the pulp. 3. Sauté chopped onions, tomatoes, ginger, and garlic. Add the mashed eggplant and peas (optional). 4. Cook until well combined and serve.'
        }
      },
      {
        id: 'pb_dinner_009',
        name: 'Keema Matar with Roti',
        region: 'punjab',
        mealType: 'dinner',
        difficulty: 'medium',
        prepTime: 35,
        budget: 'medium',
        healthGoals: ['gain', 'high_protein'],
        dietaryTags: ['non-vegetarian'],
        seasons: ['winter', 'all'],
        ageGroups: ['adults', 'teens'],
        
        option1: {
          name: 'Keema Matar Dinner',
          description: 'A delicious and hearty dish of minced meat (mutton or chicken) and green peas, served with Rotis.',
          items: [
            { item: 'Keema Matar', portion: '1 bowl', calories: 380, price: 90 },
            { item: 'Roti', portion: '3 pieces', calories: 240, price: 15 },
            { item: 'Onion Rings', portion: '1 serving', calories: 15, price: 5 }
          ],
          totalCalories: 635,
          totalPrice: 110,
          recipe: '1. Sauté whole spices and onions. Add ginger-garlic paste and then the minced meat. Brown well. 2. Add tomatoes, powdered spices, and green peas. 3. Cook until the keema is done and the oil separates. 4. Serve with hot rotis and onion rings with lemon.'
        }
      }
    ],
  
    
    
    snacks: [
      {
        id: 'pb_snacks_001',
        name: 'Tea Time Combo',
        region: 'punjab',
        mealType: 'snacks',
        difficulty: 'easy',
        prepTime: 10,
        budget: 'low',
        healthGoals: ['maintain'],
        dietaryTags: ['vegetarian'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Tea Biscuits',
          description: '1 cup Masala Chai + 2-3 Biscuits',
          items: [
            { item: 'Masala Chai', portion: '1 cup', calories: 0, price: 10 },
            { item: 'Biscuits', portion: '2-3 pieces', calories: 120, price: 15 }
          ],
          totalCalories: 120,
          totalPrice: 25,
          recipe: '1. Brew masala chai with ginger, cardamom, and milk. 2. Serve with store-bought biscuits or homemade cookies.'
        
        
        
        }
      },
      {
        id: 'pb_snacks_002',
        name: 'Street Style Snack',
        region: 'punjab',
        mealType: 'snacks',
        difficulty: 'easy',
        prepTime: 15,
        budget: 'low',
        healthGoals: ['gain', 'maintain'],
        dietaryTags: ['vegetarian', 'streetfood'],
        seasons: ['all'],
        ageGroups: ['teen', 'adult'],
  
        option1: {
          name: 'Chaat Plate',
          description: 'Aloo tikki chaat + Chutneys + Sev',
          items: [
            { item: 'Aloo Tikki', portion: '2 pieces', calories: 250, price: 20 },
            { item: 'Chutneys', portion: '2 tbsp', calories: 40, price: 10 },
            { item: 'Sev', portion: '2 tbsp', calories: 60, price: 10 }
          ],
          totalCalories: 350,
          totalPrice: 40,
          recipe: '1. Prepare aloo tikki. 2. Add chutneys, curd, and sev. 3. Serve immediately.'
        
        }
      },
  
      {
        id: 'pb_snacks_003',
        name: 'Protein Snack Combo',
        region: 'punjab',
        mealType: 'snacks',
        difficulty: 'easy',
        prepTime: 5,
        budget: 'medium',
        healthGoals: ['gain', 'fitness'],
        dietaryTags: ['high-protein'],
        seasons: ['all'],
        ageGroups: ['teen', 'adult'],
  
        option1: {
          name: 'Paneer Tikka',
          description: '200g paneer tikka + Mint chutney',
          items: [
            { item: 'Paneer Tikka', portion: '200g', calories: 300, price: 60 },
            { item: 'Mint Chutney', portion: '2 tbsp', calories: 25, price: 10 }
          ],
          totalCalories: 325,
          totalPrice: 70,
          recipe: '1. Marinate paneer with curd and spices. 2. Grill until golden. 3. Serve with mint chutney.'

        
        }
      },
        {
          id: 'pb_snacks_004',
          name: 'Punjabi Samosa Chaat',
          region: 'punjab',
          mealType: 'snacks',
          difficulty: 'medium',
          prepTime: 15,
          budget: 'low',
          healthGoals: ['gain'],
          dietaryTags: ['vegetarian', 'street_food'],
          seasons: ['all'],
          ageGroups: ['all'],
          
          option1: {
            name: 'Samosa with Chole',
            description: 'A large, crispy Punjabi samosa, crushed and topped with spicy chickpea curry and chutneys.',
            items: [
              { item: 'Samosa', portion: '1 piece', calories: 300, price: 15 },
              { item: 'Chole Topping', portion: '1/2 cup', calories: 120, price: 20 },
              { item: 'Chutneys & Onion', portion: '2 tbsp', calories: 40, price: 5 }
            ],
            totalCalories: 460,
            totalPrice: 40,
            recipe: '1. Place a hot samosa on a plate and lightly crush it. 2. Pour a generous amount of hot Pindi Chole over it. 3. Drizzle with tamarind and mint chutneys and garnish with chopped onions.'
          }
        },
        {
          id: 'pb_snacks_005',
          name: 'Amritsari Fried Fish',
          region: 'punjab',
          mealType: 'snacks',
          difficulty: 'medium',
          prepTime: 20,
          budget: 'medium',
          healthGoals: ['gain', 'high_protein'],
          dietaryTags: ['non-vegetarian', 'pescetarian', 'famous_dish'],
          seasons: ['all'],
          ageGroups: ['teens', 'adults'],
          
          option1: {
            name: 'Amritsari Fish Fry',
            description: 'A famous street food from Amritsar: batter-fried fish chunks served with chutney.',
            items: [
              { item: 'Fish Fry', portion: '4-5 pieces', calories: 350, price: 120 },
              { item: 'Mint Chutney & Onion Rings', portion: '1 serving', calories: 40, price: 10 }
            ],
            totalCalories: 390,
            totalPrice: 130,
            recipe: '1. Marinate boneless fish chunks in a spiced gram flour (besan) batter with carom seeds (ajwain). 2. Double fry the fish until it is crispy on the outside and moist inside. 3. Sprinkle with chaat masala and serve with onion rings and mint chutney.'
          }
        },
        {
          id: 'pb_snacks_006',
          name: 'Street-Style Aloo Tikki Chaat',
          region: 'punjab',
          mealType: 'snacks',
          difficulty: 'easy',
          prepTime: 15,
          budget: 'low',
          healthGoals: ['maintain'],
          dietaryTags: ['vegetarian', 'street_food', 'gluten-free'],
          seasons: ['all'],
          ageGroups: ['all'],
          
          option1: {
            name: 'Aloo Tikki Chaat',
            description: 'Crispy pan-fried potato patties topped with yogurt, tangy chutneys, and spices.',
            items: [
              { item: 'Aloo Tikki', portion: '2 pieces', calories: 300, price: 30 },
              { item: 'Yogurt & Chutney Toppings', portion: '1 serving', calories: 100, price: 15 }
            ],
            totalCalories: 400,
            totalPrice: 45,
            recipe: '1. Pan-fry spiced mashed potato patties (tikkis) on a large tawa until crisp and golden. 2. Place tikkis on a plate, top with whisked yogurt (dahi), sweet tamarind chutney, and spicy mint chutney. 3. Garnish with chaat masala and pomegranate seeds.'
          }
        },
        {
          id: 'pb_snacks_007',
          name: 'Tea Time Mathri',
          region: 'punjab',
          mealType: 'snacks',
          difficulty: 'easy',
          prepTime: 5,
          budget: 'low',
          healthGoals: ['maintain'],
          dietaryTags: ['vegetarian', 'traditional'],
          seasons: ['all'],
          ageGroups: ['all'],
          
          option1: {
            name: 'Mathri with Achaar',
            description: 'A traditional, flaky, savory biscuit served with a side of mango pickle and hot masala chai.',
            items: [
              { item: 'Mathri', portion: '4 pieces', calories: 280, price: 20 },
              { item: 'Mango Pickle', portion: '1 tbsp', calories: 30, price: 5 },
              { item: 'Masala Chai', portion: '1 cup', calories: 80, price: 10 }
            ],
            totalCalories: 390,
            totalPrice: 35,
            recipe: '1. Mathri is a pre-made snack. 2. Serve a few pieces on a plate. 3. Accompany with a spoonful of spicy mango pickle and a freshly brewed cup of masala tea.'
          }
        },
        {
          id: 'pb_snacks_008',
          name: 'Tandoori Chicken Tikka',
          region: 'punjab',
          mealType: 'snacks',
          difficulty: 'medium',
          prepTime: 20,
          budget: 'medium',
          healthGoals: ['high_protein', 'gain', 'lose'],
          dietaryTags: ['non-vegetarian', 'healthy', 'gluten-free'],
          seasons: ['all'],
          ageGroups: ['teens', 'adults'],
          
          option1: {
            name: 'Chicken Tikka Kebab',
            description: 'Smoky and succulent boneless chicken pieces marinated and cooked in a tandoor.',
            items: [
              { item: 'Chicken Tikka', portion: '5 pieces', calories: 280, price: 140 },
              { item: 'Mint Chutney & Lemon', portion: '1 serving', calories: 30, price: 10 }
            ],
            totalCalories: 310,
            totalPrice: 150,
            recipe: '1. Marinate boneless chicken chunks in a mixture of yogurt, tandoori masala, ginger-garlic paste, and lemon juice. 2. Thread onto skewers and cook in a hot tandoor or grill until charred and cooked through. 3. Serve with mint chutney and lemon wedges.'
          }
        }
      ]
  },

  // WEST BENGAL - Bengali cuisine
  'west_bengal': {
    breakfast: [
      {
        id: 'wb_breakfast_001',
        name: 'Luchi Aloo Combo',
        region: 'west_bengal',
        mealType: 'breakfast',
        difficulty: 'medium',
        prepTime: 25,
        budget: 'low',
        healthGoals: ['maintain', 'gain'],
        dietaryTags: ['vegetarian', 'traditional'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Luchi Aloo',
          description: '2 Luchi + 1 bowl Aloo curry + Pickle + Masala Chai',
          items: [
            { item: 'Luchi', portion: '2 pieces', calories: 280, price: 12 },
            { item: 'Aloo Curry', portion: '1 bowl', calories: 150, price: 20 },
            { item: 'Pickle', portion: '1 tbsp', calories: 15, price: 5 },
            { item: 'Masala Chai', portion: '1 cup', calories: 0, price: 10 }
          ],
          totalCalories: 445,
          totalPrice: 47,
          recipe: '1. Make luchi (deep-fried bread) with refined flour. 2. Prepare aloo curry with potatoes and spices. 3. Serve with pickle and masala chai.'
        
        
        }
      },
      
      {
        id: 'wb_breakfast_002',
        name: 'Bengali Breakfast Special',
        region: 'west_bengal',
        mealType: 'breakfast',
        difficulty: 'easy',
        prepTime: 15,
        budget: 'low',
        healthGoals: ['maintain', 'lose'],
        dietaryTags: ['vegetarian', 'light'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Chire Bhaja' || 'Flattened rice with peanuts and onions',
          description: '1 bowl Chire (flattened rice) + Peanuts + Onion + Green chilli',
          items: [
            { item: 'Chire', portion: '1 bowl', calories: 200, price: 15 },
            { item: 'Peanuts', portion: '2 tbsp', calories: 80, price: 8 },
            { item: 'Onion', portion: '1 small', calories: 20, price: 3 },
            { item: 'Green Chilli', portion: '1 piece', calories: 5, price: 1 }
          ],
          totalCalories: 305,
          totalPrice: 27,
          recipe: '1. Soak chire in water for 5 minutes. 2. Mix with chopped onion, green chilli, and roasted peanuts. 3. Season with salt and serve.'
        
        
        }
      },
      {
        id: 'wb_breakfast_003',
        name: 'Ruti Torkari Delight',
        region: 'west_bengal',
        mealType: 'breakfast',
        difficulty: 'easy',
        prepTime: 20,
        budget: 'low',
        healthGoals: ['maintain', 'lose'],
        dietaryTags: ['vegetarian', 'staple', 'healthy'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Ruti Alur Torkari',
          description: '3 Ruti + 1 bowl Sada Alur Torkari (simple potato curry) + 1 Boiled Egg',
          items: [
            { item: 'Ruti (Whole Wheat)', portion: '3 pieces', calories: 240, price: 9 },
            { item: 'Sada Alur Torkari', portion: '1 bowl', calories: 180, price: 15 },
            { item: 'Boiled Egg', portion: '1 piece', calories: 78, price: 7 }
          ],
          totalCalories: 498,
          totalPrice: 31,
          recipe: '1. Make thin flatbreads (ruti) from whole wheat flour. 2. Prepare a simple, runny potato curry with nigella seeds and green chilies. 3. Serve hot with a boiled egg on the side.'
        }
      },
  
      {
        id: 'wb_breakfast_004',
        name: 'Street Style Ghugni' || 'White peas curry',
        region: 'west_bengal',
        mealType: 'breakfast',
        difficulty: 'easy',
        prepTime: 10,
        budget: 'low',
        healthGoals: ['maintain', 'gain'],
        dietaryTags: ['vegetarian', 'street_food', 'protein_rich'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Ghugni Muri',
          description: '1 bowl Ghugni (yellow pea curry) mixed with puffed rice, onions, and spices.',
          items: [
            { item: 'Ghugni', portion: '1 bowl', calories: 250, price: 20 },
            { item: 'Muri (Puffed Rice)', portion: '1 large cup', calories: 110, price: 5 },
            { item: 'Toppings (Onion, Chilli)', portion: '2 tbsp', calories: 20, price: 5 }
          ],
          totalCalories: 380,
          totalPrice: 30,
          recipe: '1. Take a bowl of pre-made hot ghugni. 2. Mix in muri (puffed rice). 3. Top with finely chopped onion, green chilies, coriander, and a squeeze of lime.'
        }
      },
  
      {
        id: 'wb_breakfast_005',
        name: 'Winter Special Kochuri',
        region: 'west_bengal',
        mealType: 'breakfast',
        difficulty: 'medium',
        prepTime: 40,
        budget: 'medium',
        healthGoals: ['gain'],
        dietaryTags: ['vegetarian', 'festive', 'traditional'],
        seasons: ['winter'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Koraishutir Kochuri',
          description: '4 pcs Koraishutir Kochuri (pea-stuffed fried bread) + 1 bowl Aloor Dom + Mishti',
          items: [
            { item: 'Koraishutir Kochuri', portion: '4 pieces', calories: 480, price: 40 },
            { item: 'Aloor Dom', portion: '1 bowl', calories: 200, price: 25 },
            { item: 'Mishti (Sweet)', portion: '1 piece', calories: 150, price: 10 }
          ],
          totalCalories: 830,
          totalPrice: 75,
          recipe: '1. Make a dough and stuff with a spiced green pea filling. 2. Deep fry until golden and puffed. 3. Serve with a thick, spicy potato curry (Aloor Dom) and a traditional sweet.'
        }
      },
  
      {
        id: 'wb_breakfast_006',
        name: 'Quick Egg Toast',
        region: 'west_bengal',
        mealType: 'breakfast',
        difficulty: 'easy',
        prepTime: 10,
        budget: 'low',
        healthGoals: ['gain', 'maintain'],
        dietaryTags: ['non-vegetarian', 'quick_meal'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Dimer Pauruti',
          description: '2 slices of bread dipped in spiced egg and pan-fried.',
          items: [
            { item: 'Bread Slice', portion: '2 slices', calories: 140, price: 6 },
            { item: 'Egg', portion: '1 whole', calories: 80, price: 7 },
            { item: 'Oil & Spices', portion: '1 tsp', calories: 50, price: 3 },
            { item: 'Tea', portion: '1 cup', calories: 80, price: 7 }
          ],
          totalCalories: 350,
          totalPrice: 23,
          recipe: '1. Whisk an egg with salt, pepper, chopped onions, and chilies. 2. Dip bread slices into the egg mixture. 3. Pan-fry on a tawa with a little oil until both sides are golden brown.'
        }
      },
  
      {
        id: 'wb_breakfast_007',
        name: 'Puffed Rice Mix',
        region: 'west_bengal',
        mealType: 'breakfast',
        difficulty: 'easy',
        prepTime: 5,
        budget: 'low',
        healthGoals: ['lose', 'maintain'],
        dietaryTags: ['vegetarian', 'vegan', 'light', 'street_food'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Jhal Muri',
          description: 'Muri mixed with chanachur, onion, potato, spices, and mustard oil.',
          items: [
            { item: 'Muri (Puffed Rice)', portion: '2 cups', calories: 220, price: 10 },
            { item: 'Chanachur (Bombay Mix)', portion: '1/4 cup', calories: 150, price: 10 },
            { item: 'Veggies & Spices', portion: '1/2 cup', calories: 40, price: 5 },
            { item: 'Mustard Oil', portion: '1 tsp', calories: 40, price: 2 }
          ],
          totalCalories: 450,
          totalPrice: 27,
          recipe: '1. In a large bowl, mix puffed rice with chanachur. 2. Add chopped boiled potato, onion, tomato, chili, and coriander. 3. Drizzle raw mustard oil and sprinkle with special muri masala. Mix well and serve.'
        }
      },
  
      {
        id: 'wb_breakfast_008',
        name: 'Classic Paratha Combo',
        region: 'west_bengal',
        mealType: 'breakfast',
        difficulty: 'medium',
        prepTime: 25,
        budget: 'low',
        healthGoals: ['gain', 'maintain'],
        dietaryTags: ['vegetarian', 'staple'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Porota Torkari',
          description: '2 Trikon Porota (triangle paratha) + 1 bowl Ghugni or Aloo Torkari.',
          items: [
            { item: 'Trikon Porota', portion: '2 pieces', calories: 300, price: 20 },
            { item: 'Ghugni', portion: '1 bowl', calories: 250, price: 20 }
          ],
          totalCalories: 550,
          totalPrice: 40,
          recipe: '1. Make layered, triangular parathas from whole wheat or refined flour dough. 2. Pan-fry with oil until crispy. 3. Serve hot with a side of Ghugni or simple potato curry.'
        }
      },
      
      {
        id: 'wb_breakfast_009',
        name: 'Hearty Dal Puri',
        region: 'west_bengal',
        mealType: 'breakfast',
        difficulty: 'medium',
        prepTime: 35,
        budget: 'low',
        healthGoals: ['gain', 'maintain'],
        dietaryTags: ['vegetarian', 'traditional'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Dalpuri Alur Dom',
          description: '4 pcs Dalpuri (lentil-stuffed puri) with a side of Aloor Dom.',
          items: [
            { item: 'Dalpuri', portion: '4 pieces', calories: 420, price: 32 },
            { item: 'Aloor Dom', portion: '1 bowl', calories: 200, price: 20 }
          ],
          totalCalories: 620,
          totalPrice: 52,
          recipe: '1. Prepare a filling of spiced, ground lentils (chana dal). 2. Stuff the filling into small dough balls and roll them out. 3. Deep fry until puffed and golden. Serve with potato curry.'
        }
      },
  
      {
        id: 'wb_breakfast_010',
        name: 'Festive Radhaballabhi',
        region: 'west_bengal',
        mealType: 'breakfast',
        difficulty: 'hard',
        prepTime: 45,
        budget: 'medium',
        healthGoals: ['gain'],
        dietaryTags: ['vegetarian', 'festive', 'traditional', 'vegan_option'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Radhaballabhi & Cholar Dal',
          description: '3 pcs Radhaballabhi + 1 bowl Narkel dewa Cholar Dal (Lentil curry with coconut).',
          items: [
            { item: 'Radhaballabhi', portion: '3 pieces', calories: 450, price: 45 },
            { item: 'Cholar Dal', portion: '1 bowl', calories: 250, price: 30 }
          ],
          totalCalories: 700,
          totalPrice: 75,
          recipe: '1. Prepare a spiced Urad Dal (lentil) paste for stuffing. 2. Stuff into refined flour dough, roll out, and deep fry. 3. Prepare Chana Dal with coconut pieces, ginger, and Bengali spices. Serve together.'
        }
      },
  
      {
        id: 'wb_breakfast_011',
        name: 'Traditional Farmer\'s Meal',
        region: 'west_bengal',
        mealType: 'breakfast',
        difficulty: 'easy',
        prepTime: 5,
        budget: 'low',
        healthGoals: ['maintain'],
        dietaryTags: ['traditional', 'probiotic', 'cooling'],
        seasons: ['summer'],
        ageGroups: ['adults'],
        
        option1: {
          name: 'Panta Bhat',
          description: 'Fermented rice with onion, green chilli, salt and a side of Aloo Bhate (mashed potato).',
          items: [
            { item: 'Panta Bhat (Fermented Rice)', portion: '1 bowl', calories: 180, price: 5 },
            { item: 'Onion & Chilli', portion: '1 serving', calories: 25, price: 4 },
            { item: 'Aloo Bhate', portion: '2 tbsp', calories: 80, price: 10 },
            { item: 'Mustard Oil', portion: '1 tsp', calories: 40, price: 1 }
          ],
          totalCalories: 325,
          totalPrice: 20,
          recipe: '1. Soak leftover cooked rice in water overnight. 2. In the morning, mash the rice slightly. 3. Mix with salt, chopped onion, green chili, and a drizzle of mustard oil. Serve with Aloo Bhate.'
        }
      }
    ],
    
    lunch: [
      {
        id: 'wb_lunch_001',
        name: 'Everyday Veg Thali',
        region: 'west_bengal',
        mealType: 'lunch',
        difficulty: 'medium',
        prepTime: 45,
        budget: 'low',
        healthGoals: ['maintain', 'lose'],
        dietaryTags: ['vegetarian', 'staple', 'healthy'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Niramish Thali',
          description: 'Bhat (Rice), Dal, Bhaja (Fritters), and a seasonal Torkari (vegetable curry).',
          items: [
            { item: 'Bhat (Steamed Rice)', portion: '1 plate', calories: 300, price: 10 },
            { item: 'Musur Dal (Red Lentil)', portion: '1 bowl', calories: 150, price: 15 },
            { item: 'Aloo Bhaja (Potato Fries)', portion: '1 serving', calories: 200, price: 10 },
            { item: 'Mixed Veg Torkari', portion: '1 bowl', calories: 150, price: 20 }
          ],
          totalCalories: 800,
          totalPrice: 55,
          recipe: '1. Cook rice and dal separately. 2. Finely slice potatoes and fry until crisp. 3. Sauté seasonal vegetables with Bengali five-spice (panch phoron) to make the torkari. 4. Serve all items hot.'
        }
      },
  
      {
        id: 'wb_lunch_002',
        name: 'Classic Fish Curry Meal',
        region: 'west_bengal',
        mealType: 'lunch',
        difficulty: 'medium',
        prepTime: 40,
        budget: 'medium',
        healthGoals: ['maintain', 'gain'],
        dietaryTags: ['non-vegetarian', 'pescetarian', 'staple'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Macher Jhol Bhat',
          description: 'Bhat, Dal, Begun Bhaja (Fried Eggplant), and Macher Jhol (light fish curry).',
          items: [
            { item: 'Bhat (Steamed Rice)', portion: '1 plate', calories: 300, price: 10 },
            { item: 'Dal', portion: '1 bowl', calories: 150, price: 15 },
            { item: 'Begun Bhaja', portion: '2 pieces', calories: 150, price: 10 },
            { item: 'Rui Macher Jhol (Rohu Fish)', portion: '1 piece', calories: 250, price: 40 }
          ],
          totalCalories: 850,
          totalPrice: 75,
          recipe: '1. Marinate Rohu fish with turmeric and salt, then lightly fry. 2. Make a thin gravy with potato, cauliflower, and spices like cumin and ginger. 3. Add the fried fish to the gravy and simmer. 4. Serve with rice, dal, and fried eggplant.'
        }
      },
  
      {
        id: 'wb_lunch_003',
        name: 'Homestyle Chicken Meal',
        region: 'west_bengal',
        mealType: 'lunch',
        difficulty: 'medium',
        prepTime: 50,
        budget: 'medium',
        healthGoals: ['gain', 'maintain'],
        dietaryTags: ['non-vegetarian', 'comfort_food'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Murgir Jhol Bhat',
          description: 'Bhat with a light, homestyle chicken and potato curry (Murgir Jhol), and a side of salad.',
          items: [
            { item: 'Bhat (Steamed Rice)', portion: '1 plate', calories: 300, price: 10 },
            { item: 'Murgir Jhol', portion: '2 pieces chicken, 1 potato', calories: 350, price: 60 },
            { item: 'Salad (Cucumber, Onion)', portion: '1 serving', calories: 30, price: 10 }
          ],
          totalCalories: 680,
          totalPrice: 80,
          recipe: '1. Sauté onions, ginger-garlic paste, and tomatoes. 2. Add chicken pieces and potatoes, and cook with spices like turmeric, coriander, and cumin. 3. Add water to create a thin, flavourful gravy (jhol). 4. Serve hot with rice.'
        }
      },
  
      {
        id: 'wb_lunch_004',
        name: 'Simple Egg Curry Meal',
        region: 'west_bengal',
        mealType: 'lunch',
        difficulty: 'easy',
        prepTime: 30,
        budget: 'low',
        healthGoals: ['maintain', 'gain'],
        dietaryTags: ['non-vegetarian', 'eggetarian'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Dimer Dalna Bhat',
          description: 'Bhat served with a rich curry of boiled eggs and potatoes (Dimer Dalna).',
          items: [
            { item: 'Bhat (Steamed Rice)', portion: '1 plate', calories: 300, price: 10 },
            { item: 'Dimer Dalna', portion: '2 eggs, 1 potato', calories: 350, price: 35 },
            { item: 'Lebu (Lime Wedge)', portion: '1 piece', calories: 5, price: 2 }
          ],
          totalCalories: 655,
          totalPrice: 47,
          recipe: '1. Fry boiled eggs until golden. 2. Make a gravy with onion, ginger, garlic, tomatoes, and powdered spices. 3. Add fried eggs and boiled potato chunks to the gravy and simmer. 4. Garnish with garam masala and serve with rice.'
        }
      },
      
      {
        id: 'wb_lunch_005',
        name: 'Vegetarian Paneer Meal',
        region: 'west_bengal',
        mealType: 'lunch',
        difficulty: 'medium',
        prepTime: 35,
        budget: 'medium',
        healthGoals: ['maintain', 'gain'],
        dietaryTags: ['vegetarian', 'protein_rich'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Ruti Paneer Torkari',
          description: 'Ruti (flatbread) served with a simple, homestyle paneer curry.',
          items: [
            { item: 'Ruti (Whole Wheat)', portion: '3 pieces', calories: 240, price: 12 },
            { item: 'Paneer Torkari', portion: '1 bowl', calories: 300, price: 50 },
            { item: 'Dal', portion: '1 small bowl', calories: 120, price: 15 }
          ],
          totalCalories: 660,
          totalPrice: 77,
          recipe: '1. Sauté paneer cubes until light brown. 2. Prepare a gravy with tomato, ginger paste, and basic spices. 3. Add paneer and peas or potatoes, and cook until the gravy thickens. 4. Serve with hot Ruti and a side of dal.'
        }
      },
  
      {
        id: 'wb_lunch_006',
        name: 'Sunday Mutton Special',
        region: 'west_bengal',
        mealType: 'lunch',
        difficulty: 'hard',
        prepTime: 90,
        budget: 'high',
        healthGoals: ['gain'],
        dietaryTags: ['non-vegetarian', 'comfort_food'],
        seasons: ['all'],
        ageGroups: ['adults'],
        
        option1: {
          name: 'Mangshor Jhol Bhat',
          description: 'The quintessential Bengali Sunday lunch: Steamed Rice with a slow-cooked, spicy mutton curry.',
          items: [
            { item: 'Bhat (Steamed Rice)', portion: '1 plate', calories: 300, price: 10 },
            { item: 'Kosha Mangsho (Mutton Curry)', portion: '2 pieces, 1 potato', calories: 450, price: 100 },
            { item: 'Salad', portion: '1 serving', calories: 30, price: 10 }
          ],
          totalCalories: 780,
          totalPrice: 120,
          recipe: '1. Marinate mutton pieces with yogurt, ginger-garlic paste, and spices. 2. Slow-cook the mutton with fried onions and potatoes in a pressure cooker or heavy-bottomed pan until tender. 3. The gravy should be rich and dark. Serve hot with rice.'
        }
      },
  
      {
        id: 'wb_lunch_007',
        name: 'Healthy Bitter Stew Meal',
        region: 'west_bengal',
        mealType: 'lunch',
        difficulty: 'medium',
        prepTime: 30,
        budget: 'low',
        healthGoals: ['lose', 'maintain'],
        dietaryTags: ['vegetarian', 'healthy', 'traditional'],
        seasons: ['summer'],
        ageGroups: ['adults'],
        
        option1: {
          name: 'Shukto Dal Bhat',
          description: 'A traditional, light Bengali meal starting with Shukto (mixed vegetable stew with a bitter taste) and Dal.',
          items: [
            { item: 'Bhat (Steamed Rice)', portion: '1 plate', calories: 300, price: 10 },
            { item: 'Shukto', portion: '1 bowl', calories: 120, price: 25 },
            { item: 'Musur Dal', portion: '1 bowl', calories: 150, price: 15 },
            { item: 'Uchhe Bhaja (Fried Bitter Gourd)', portion: '2 pieces', calories: 100, price: 10 }
          ],
          totalCalories: 670,
          totalPrice: 60,
          recipe: '1. Cook a variety of vegetables like raw banana, drumsticks, bitter gourd, and potato in a milk-based gravy. 2. Temper with mustard paste (radhuni) and panch phoron. 3. Serve as the first course with rice.'
        }
      },
      
      {
        id: 'wb_lunch_008',
        name: 'Mustard Fish Meal',
        region: 'west_bengal',
        mealType: 'lunch',
        difficulty: 'medium',
        prepTime: 30,
        budget: 'medium',
        healthGoals: ['maintain'],
        dietaryTags: ['non-vegetarian', 'pescetarian', 'traditional'],
        seasons: ['monsoon', 'all'],
        ageGroups: ['adults'],
        
        option1: {
          name: 'Sorshe Maach Bhat',
          description: 'Steamed Rice with a pungent and spicy mustard-based fish curry.',
          items: [
            { item: 'Bhat (Steamed Rice)', portion: '1 plate', calories: 300, price: 10 },
            { item: 'Sorshe Pabda (Mustard Pabda Fish)', portion: '1 piece', calories: 300, price: 60 },
            { item: 'Tok Dal (Sour Lentil)', portion: '1 bowl', calories: 120, price: 15 }
          ],
          totalCalories: 720,
          totalPrice: 85,
          recipe: '1. Make a paste of mustard seeds, poppy seeds, and green chilies. 2. Lightly fry Pabda or Ilish fish. 3. Cook the fish in a gravy made from the mustard paste, turmeric, and mustard oil. Do not overcook. 4. Serve with rice.'
        }
      },
  
      {
        id: 'wb_lunch_009',
        name: 'Monsoon Khichuri Combo',
        region: 'west_bengal',
        mealType: 'lunch',
        difficulty: 'easy',
        prepTime: 40,
        budget: 'low',
        healthGoals: ['maintain', 'gain'],
        dietaryTags: ['comfort_food', 'vegetarian', 'non-vegetarian_option'],
        seasons: ['monsoon'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Khichuri aar Bhaja',
          description: 'A rainy day special: Rice and lentil porridge (Khichuri) with various fried accompaniments.',
          items: [
            { item: 'Khichuri', portion: '1 large bowl', calories: 450, price: 40 },
            { item: 'Begun Bhaja', portion: '2 pieces', calories: 150, price: 10 },
            { item: 'Dimer Omelette (Egg Omelette)', portion: '1 egg', calories: 100, price: 12 },
            { item: 'Papad Bhaja', portion: '2 pieces', calories: 80, price: 8 }
          ],
          totalCalories: 780,
          totalPrice: 70,
          recipe: '1. Pressure cook rice and roasted moong dal with turmeric, ginger, and vegetables like potato and cauliflower. 2. Temper with ghee, cumin seeds, and bay leaf. 3. Serve hot with an omelette, fried eggplant, and papad.'
        }
      },
  
      {
        id: 'wb_lunch_010',
        name: 'Simple Fried Fish Meal',
        region: 'west_bengal',
        mealType: 'lunch',
        difficulty: 'easy',
        prepTime: 25,
        budget: 'medium',
        healthGoals: ['maintain'],
        dietaryTags: ['non-vegetarian', 'pescetarian'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Maach Bhaja Dal Bhat',
          description: 'A comforting meal of rice, dal, and crispy fried fish.',
          items: [
            { item: 'Bhat (Steamed Rice)', portion: '1 plate', calories: 300, price: 10 },
            { item: 'Dal', portion: '1 bowl', calories: 150, price: 15 },
            { item: 'Maach Bhaja (Fried Fish)', portion: '1 piece', calories: 250, price: 40 },
            { item: 'Aloo Seddho (Mashed Potato)', portion: '1 scoop', calories: 100, price: 10 }
          ],
          totalCalories: 800,
          totalPrice: 75,
          recipe: '1. Marinate fresh fish (like Parshe or Pomfret) with salt and turmeric. 2. Pan-fry in mustard oil until crisp and golden brown on both sides. 3. Serve immediately with hot rice and dal.'
        }
      },
  
      {
        id: 'wb_lunch_011',
        name: 'Vegetarian Soya Meal',
        region: 'west_bengal',
        mealType: 'lunch',
        difficulty: 'easy',
        prepTime: 30,
        budget: 'low',
        healthGoals: ['gain', 'maintain'],
        dietaryTags: ['vegetarian', 'vegan', 'protein_rich'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Soyabean Curry Meal',
          description: 'Rice with a hearty and spicy Soya Chunks and Potato curry.',
          items: [
            { item: 'Bhat (Steamed Rice)', portion: '1 plate', calories: 300, price: 10 },
            { item: 'Soyabean er Torkari', portion: '1 bowl', calories: 250, price: 30 },
            { item: 'Shaak Bhaja (Fried Greens)', portion: '1 serving', calories: 100, price: 15 }
          ],
          totalCalories: 650,
          totalPrice: 55,
          recipe: '1. Boil soya chunks and squeeze out the water. 2. Sauté the chunks with potatoes, onions, ginger-garlic paste and spices. 3. Add water to make a thick gravy. 4. Serve with rice and a side of fried seasonal greens.'
        }
      },
  
      {
        id: 'wb_lunch_012',
        name: 'Yogurt Fish Curry Meal',
        region: 'west_bengal',
        mealType: 'lunch',
        difficulty: 'medium',
        prepTime: 35,
        budget: 'medium',
        healthGoals: ['maintain'],
        dietaryTags: ['non-vegetarian', 'pescetarian'],
        seasons: ['summer'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Doi Maach Bhat',
          description: 'A light and tangy fish curry made with yogurt, perfect for summer.',
          items: [
            { item: 'Bhat (Steamed Rice)', portion: '1 plate', calories: 300, price: 10 },
            { item: 'Doi Maach (Rohu)', portion: '1 piece', calories: 320, price: 50 },
            { item: 'Jhurjhure Aloo Bhaja', portion: '1 serving', calories: 150, price: 10 }
          ],
          totalCalories: 770,
          totalPrice: 70,
          recipe: '1. Lightly fry fish pieces. 2. Make a gravy with whisked yogurt, onion paste, and ginger paste. Avoid using turmeric. 3. Gently simmer the fish in the yogurt gravy. 4. Garnish with garam masala and serve with rice.'
        }
      },
  
      {
        id: 'wb_lunch_013',
        name: 'Aloo Posto Meal',
        region: 'west_bengal',
        mealType: 'lunch',
        difficulty: 'easy',
        prepTime: 25,
        budget: 'low',
        healthGoals: ['maintain', 'gain'],
        dietaryTags: ['vegetarian', 'comfort_food', 'traditional'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Aloo Posto Dal Bhat',
          description: 'A classic comfort meal of rice, dal, and potatoes cooked in a thick poppy seed paste.',
          items: [
            { item: 'Bhat (Steamed Rice)', portion: '1 plate', calories: 300, price: 10 },
            { item: 'Biulir Dal (Urad Dal)', portion: '1 bowl', calories: 180, price: 20 },
            { item: 'Aloo Posto', portion: '1 bowl', calories: 280, price: 30 }
          ],
          totalCalories: 760,
          totalPrice: 60,
          recipe: '1. Make a thick paste of poppy seeds (posto) and green chilies. 2. Sauté diced potatoes with nigella seeds (kalo jeere). 3. Add the poppy seed paste and cook until the raw smell is gone and oil separates. 4. Serve with a thick dal like Biulir Dal and rice.'
        }
      },
      {
        id: 'wb_lunch_014',
        name: 'Sweet Yellow Pulao Meal',
        region: 'west_bengal',
        mealType: 'lunch',
        difficulty: 'medium',
        prepTime: 45,
        budget: 'medium',
        healthGoals: ['gain'],
        dietaryTags: ['vegetarian', 'festive', 'traditional', 'non-vegetarian_option'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Basanti Pulao with Alur Dom',
          description: 'Fragrant, sweet pulao made with Gobindobhog rice, ghee, nuts, and raisins, served with a spicy potato curry.',
          items: [
            { item: 'Basanti Pulao', portion: '1 plate', calories: 450, price: 50 },
            { item: 'Alur Dom', portion: '1 bowl', calories: 200, price: 25 },
            { item: 'Salad', portion: '1 serving', calories: 30, price: 10 }
          ],
          totalCalories: 680,
          totalPrice: 85,
          recipe: '1. Wash and dry Gobindobhog rice. Sauté cashews and raisins in ghee and set aside. 2. In the same ghee, temper whole spices, then sauté the rice with ginger paste, turmeric, and salt. 3. Add hot water and sugar, and cook until the rice is fluffy. 4. Garnish with fried nuts and serve with a spicy Dum Aloo.'
        }
      },
  
      {
        id: 'wb_lunch_015',
        name: 'Homestyle Kolkata Biryani',
        region: 'west_bengal',
        mealType: 'lunch',
        difficulty: 'hard',
        prepTime: 120,
        budget: 'medium',
        healthGoals: ['gain'],
        dietaryTags: ['non-vegetarian', 'comfort_food', 'weekend_special'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Kolkata Chicken Biryani',
          description: 'Aromatic long-grain rice slow-cooked (dum) with marinated chicken, a large piece of potato, and a boiled egg.',
          items: [
            { item: 'Chicken Biryani', portion: '1 plate (1pc chicken, 1 potato, 1 egg)', calories: 650, price: 120 },
            { item: 'Raita', portion: '1 small bowl', calories: 80, price: 20 }
          ],
          totalCalories: 730,
          totalPrice: 140,
          recipe: '1. Marinate chicken and par-cook basmati rice. 2. Boil and pan-fry large potato chunks. 3. In a heavy-bottomed pot, layer the rice, cooked chicken, fried potato, and a boiled egg. 4. Add fragrant ingredients like saffron milk, kewra water, and ghee. 5. Seal the pot and cook on low flame (dum) for 25-30 minutes. Serve hot with raita.'
        }
      }
    ],
    
    dinner: [
      {
        id: 'wb_dinner_001',
        name: 'Roti Dal Combo',
        region: 'west_bengal',
        mealType: 'dinner',
        difficulty: 'easy',
        prepTime: 40,
        budget: 'low',
        healthGoals: ['maintain', 'lose'],
        dietaryTags: ['vegetarian', 'light', 'healthy'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Ruti, Dal, Torkari',
          description: '3 Rutis + 1 bowl Dal + Seasonal Vegetable curry',
          items: [
            { item: 'Ruti (Chapattis)', portion: '3 pieces', calories: 240, price: 9 },
            { item: 'Musur Dal (Red Lentil)', portion: '1 bowl', calories: 150, price: 15 },
            { item: 'Seasonal Torkari', portion: '1 bowl', calories: 150, price: 20 }
          ],
          totalCalories: 540,
          totalPrice: 44,
          recipe: '1. Make soft whole wheat rotis. 2. Prepare a simple red lentil dal tempered with panch phoron. 3. Cook a light curry with seasonal vegetables like beans, carrots, and potatoes. 4. Serve hot.'
        }
      },
      {
        id: 'wb_dinner_002',
        name: 'Light Chicken Curry Dinner',
        region: 'west_bengal',
        mealType: 'dinner',
        difficulty: 'medium',
        prepTime: 45,
        budget: 'medium',
        healthGoals: ['maintain', 'gain'],
        dietaryTags: ['non-vegetarian', 'comfort_food', 'protein_rich'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Ruti aar Murgir Jhol',
          description: '3 Rutis with a light, homestyle chicken and potato curry.',
          items: [
            { item: 'Ruti (Chapattis)', portion: '3 pieces', calories: 240, price: 9 },
            { item: 'Murgir Patla Jhol', portion: '2 pieces chicken, 1 potato', calories: 300, price: 50 },
            { item: 'Salad', portion: '1 serving', calories: 20, price: 10 }
          ],
          totalCalories: 560,
          totalPrice: 69,
          recipe: '1. Prepare whole wheat rotis. 2. Make a light chicken curry (jhol) with potatoes, using ginger, cumin, and minimal spices rather than a heavy paste. 3. Serve hot with a side of cucumber and onion salad.'
        }
      },
      {
        id: 'wb_dinner_003',
        name: 'Weekend Luchi Special',
        region: 'west_bengal',
        mealType: 'dinner',
        difficulty: 'medium',
        prepTime: 50,
        budget: 'low',
        healthGoals: ['gain'],
        dietaryTags: ['vegetarian', 'traditional', 'festive'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Luchi, Alur Dom, Cholar Dal',
          description: 'A classic celebratory dinner of fluffy fried bread (Luchi) with spicy Dum Aloo and sweet Cholar Dal.',
          items: [
            { item: 'Luchi', portion: '5 pieces', calories: 480, price: 25 },
            { item: 'Alur Dom', portion: '1 bowl', calories: 200, price: 25 },
            { item: 'Cholar Dal', portion: '1 small bowl', calories: 220, price: 20 }
          ],
          totalCalories: 900,
          totalPrice: 70,
          recipe: '1. Make a dough with refined flour (maida) and deep fry into luchis. 2. Prepare a spicy, thick potato curry (Alur Dom). 3. Cook chana dal with coconut pieces and a hint of sweetness. 4. Serve all three together.'
        }
      },
      {
        id: 'wb_dinner_004',
        name: 'Smoky Eggplant Mash Meal',
        region: 'west_bengal',
        mealType: 'dinner',
        difficulty: 'easy',
        prepTime: 25,
        budget: 'low',
        healthGoals: ['lose', 'maintain'],
        dietaryTags: ['vegetarian', 'vegan', 'healthy', 'simple'],
        seasons: ['all'],
        ageGroups: ['adults'],
        
        option1: {
          name: 'Ruti aar Begun Bhorta',
          description: 'Ruti served with fire-roasted eggplant mash, mixed with mustard oil, onions, and chilies.',
          items: [
            { item: 'Ruti (Chapattis)', portion: '3 pieces', calories: 240, price: 9 },
            { item: 'Begun Bhorta', portion: '1 bowl', calories: 150, price: 25 },
            { item: 'Dal', portion: '1 small bowl', calories: 120, price: 15 }
          ],
          totalCalories: 510,
          totalPrice: 49,
          recipe: '1. Roast a large eggplant over an open flame until the skin is charred and the flesh is soft. 2. Peel the skin, mash the flesh, and mix with raw mustard oil, chopped onions, green chilies, and salt. 3. Serve with hot rotis.'
        }
      },
      {
        id: 'wb_dinner_005',
        name: 'Simple Paneer Dinner',
        region: 'west_bengal',
        mealType: 'dinner',
        difficulty: 'medium',
        prepTime: 35,
        budget: 'medium',
        healthGoals: ['maintain', 'gain'],
        dietaryTags: ['vegetarian', 'protein_rich'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Porota aar Matar Paneer',
          description: 'Soft, layered parathas served with a simple Bengali-style green pea and paneer curry.',
          items: [
            { item: 'Porota (Paratha)', portion: '2 pieces', calories: 300, price: 20 },
            { item: 'Matar Paneer', portion: '1 bowl', calories: 320, price: 50 }
          ],
          totalCalories: 620,
          totalPrice: 70,
          recipe: '1. Make triangular parathas and pan-fry with a little oil. 2. Prepare a light gravy with tomato, ginger, and cumin powder. 3. Add green peas and paneer cubes and simmer until cooked. 4. Serve hot.'
        }
      },
      {
        id: 'wb_dinner_006',
        name: 'Bengali Fried Rice Combo',
        region: 'west_bengal',
        mealType: 'dinner',
        difficulty: 'medium',
        prepTime: 40,
        budget: 'medium',
        healthGoals: ['gain'],
        dietaryTags: ['non-vegetarian', 'indo-chinese'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Fried Rice aar Chilli Chicken',
          description: 'A slightly sweet Bengali-style fried rice with vegetables and cashews, paired with homestyle chili chicken.',
          items: [
            { item: 'Bengali Fried Rice', portion: '1 plate', calories: 400, price: 60 },
            { item: 'Chilli Chicken (Homestyle)', portion: '4 pieces with gravy', calories: 350, price: 80 }
          ],
          totalCalories: 750,
          totalPrice: 140,
          recipe: '1. Sauté finely chopped carrots, beans, and capsicum in ghee. Add cashews and raisins. 2. Mix with pre-cooked long-grain rice, a pinch of sugar, salt, and pepper. 3. For chili chicken, stir-fry chicken with soy sauce, vinegar, ginger-garlic, onions, and capsicum.'
        }
      },
      {
        id: 'wb_dinner_007',
        name: 'Hearty Chickpea Curry Meal',
        region: 'west_bengal',
        mealType: 'dinner',
        difficulty: 'easy',
        prepTime: 30,
        budget: 'low',
        healthGoals: ['maintain', 'gain'],
        dietaryTags: ['vegetarian', 'vegan', 'protein_rich'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Ruti aar Chana Masala',
          description: 'Roti served with a tangy and spicy chickpea curry, a popular North Indian dish made Bengali style.',
          items: [
            { item: 'Ruti (Chapattis)', portion: '3 pieces', calories: 240, price: 9 },
            { item: 'Chana Masala', portion: '1 bowl', calories: 280, price: 35 },
            { item: 'Onion Salad', portion: '1 serving', calories: 20, price: 5 }
          ],
          totalCalories: 540,
          totalPrice: 49,
          recipe: '1. Sauté onions, ginger-garlic, and tomato puree. 2. Add boiled chickpeas and chana masala spice mix. 3. Simmer until the gravy thickens. 4. Garnish with coriander and serve with roti and sliced onions.'
        }
      },
      {
        id: 'wb_dinner_008',
        name: 'Simple Porota Torkari',
        region: 'west_bengal',
        mealType: 'dinner',
        difficulty: 'easy',
        prepTime: 30,
        budget: 'low',
        healthGoals: ['maintain'],
        dietaryTags: ['vegetarian', 'comfort_food'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Porota aar Aloo Phulkopir Torkari',
          description: 'Parathas served with a simple, classic curry of potato and cauliflower.',
          items: [
            { item: 'Porota (Paratha)', portion: '2 pieces', calories: 300, price: 20 },
            { item: 'Aloo Phulkopir Dalna', portion: '1 bowl', calories: 180, price: 25 }
          ],
          totalCalories: 480,
          totalPrice: 45,
          recipe: '1. Pan-fry parathas. 2. Lightly fry cauliflower florets and potato cubes. 3. Make a simple gravy with ginger paste, tomato, and cumin powder, then add the vegetables and cook until tender. 4. Serve hot.'
        }
      },
      {
        id: 'wb_dinner_009',
        name: 'Light Fish Curry with Roti',
        region: 'west_bengal',
        mealType: 'dinner',
        difficulty: 'medium',
        prepTime: 35,
        budget: 'medium',
        healthGoals: ['maintain', 'lose'],
        dietaryTags: ['non-vegetarian', 'pescetarian', 'light', 'healthy'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Ruti aar Macher Jhol',
          description: 'A light and healthy dinner of whole wheat Roti served with a soupy, homestyle fish curry.',
          items: [
            { item: 'Ruti (Chapattis)', portion: '3 pieces', calories: 240, price: 9 },
            { item: 'Macher Patla Jhol (Katla Fish)', portion: '1 piece', calories: 220, price: 45 }
          ],
          totalCalories: 460,
          totalPrice: 54,
          recipe: '1. Prepare soft rotis. 2. Make a very light, soupy curry (jhol) with fish, potatoes, and cauliflower using ginger and cumin powder. 3. The gravy should be thin and flavourful. Serve hot.'
        }
      },
      {
        id: 'wb_dinner_010',
        name: 'One-Pot Khichuri Dinner',
        region: 'west_bengal',
        mealType: 'dinner',
        difficulty: 'easy',
        prepTime: 30,
        budget: 'low',
        healthGoals: ['maintain'],
        dietaryTags: ['vegetarian', 'one-pot_meal', 'comfort_food', 'gluten_free'],
        seasons: ['monsoon', 'winter'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Niramish Khichuri',
          description: 'A simple, no-onion-garlic rice and lentil porridge with vegetables, served with fried papad.',
          items: [
            { item: 'Vegetable Khichuri', portion: '1 large bowl', calories: 380, price: 40 },
            { item: 'Papad Bhaja', portion: '2 pieces', calories: 80, price: 5 },
            { item: 'Ghee', portion: '1 tsp', calories: 45, price: 5 }
          ],
          totalCalories: 505,
          totalPrice: 50,
          recipe: '1. Pressure cook rice, moong dal, and chopped vegetables like potatoes and cauliflower with turmeric and ginger. 2. Temper with ghee, cumin seeds, and bay leaf. 3. Serve hot with a dollop of ghee and crispy papad.'
        }
      },
      {
        id: 'wb_dinner_011',
        name: 'Classic Aloo Posto Dinner',
        region: 'west_bengal',
        mealType: 'dinner',
        difficulty: 'easy',
        prepTime: 30,
        budget: 'low',
        healthGoals: ['maintain', 'gain'],
        dietaryTags: ['vegetarian', 'traditional', 'comfort_food'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Ruti, Dal, Aloo Posto',
          description: 'A quintessential Bengali meal of Roti, Dal, and potatoes cooked in a thick poppy seed paste.',
          items: [
            { item: 'Ruti (Chapattis)', portion: '3 pieces', calories: 240, price: 9 },
            { item: 'Musur Dal (Red Lentil)', portion: '1 bowl', calories: 150, price: 15 },
            { item: 'Aloo Posto', portion: '1 bowl', calories: 280, price: 30 }
          ],
          totalCalories: 670,
          totalPrice: 54,
          recipe: '1. Make a thick paste of poppy seeds (posto) and green chilies. 2. Sauté diced potatoes with nigella seeds. 3. Add the posto paste and cook with a little water until potatoes are tender and the gravy is thick. 4. Serve with dal and roti.'
        }
      },
      {
        id: 'wb_dinner_012',
        name: 'Dhaba-Style Egg Tadka',
        region: 'west_bengal',
        mealType: 'dinner',
        difficulty: 'medium',
        prepTime: 35,
        budget: 'low',
        healthGoals: ['gain'],
        dietaryTags: ['non-vegetarian', 'eggetarian', 'protein_rich'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Torka aar Ruti',
          description: 'A very popular dinner of whole lentils (Tadka dal) slow-cooked and finished with scrambled eggs.',
          items: [
            { item: 'Tawa Roti', portion: '3 pieces', calories: 240, price: 9 },
            { item: 'Dimer Torka (Egg Tadka)', portion: '1 plate', calories: 350, price: 45 }
          ],
          totalCalories: 590,
          totalPrice: 54,
          recipe: '1. Boil whole moong dal until soft. 2. Sauté onions, ginger, garlic, and tomatoes. Add the boiled dal and cook. 3. In a separate pan, scramble an egg with onions and chilies. 4. Mix the scrambled egg into the dal just before serving. Best served with Tawa Roti.'
        }
      },
      {
        id: 'wb_dinner_013',
        name: 'Soya Chunk Curry Meal',
        region: 'west_bengal',
        mealType: 'dinner',
        difficulty: 'easy',
        prepTime: 30,
        budget: 'low',
        healthGoals: ['maintain', 'lose'],
        dietaryTags: ['vegetarian', 'vegan', 'healthy', 'protein_rich'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Ruti aar Soyabean er Torkari',
          description: 'A healthy, high-protein dinner with Roti and a curry of soya chunks and potatoes.',
          items: [
            { item: 'Ruti (Chapattis)', portion: '3 pieces', calories: 240, price: 9 },
            { item: 'Soya Chunk Curry', portion: '1 bowl', calories: 220, price: 25 }
          ],
          totalCalories: 460,
          totalPrice: 34,
          recipe: '1. Boil soya chunks and squeeze out excess water. 2. Make a simple curry with potatoes, onions, ginger, and tomatoes. 3. Add the soya chunks and simmer until the gravy is absorbed. 4. Serve hot with roti.'
        }
      },
      {
        id: 'wb_dinner_014',
        name: 'Hearty Paratha Ghugni',
        region: 'west_bengal',
        mealType: 'dinner',
        difficulty: 'medium',
        prepTime: 40,
        budget: 'low',
        healthGoals: ['gain'],
        dietaryTags: ['vegetarian', 'comfort_food'],
        seasons: ['all'],
        ageGroups: ['all'],
        
        option1: {
          name: 'Porota aar Ghugni',
          description: 'A fulfilling dinner of flaky parathas served with a thick, spicy yellow pea curry (Ghugni).',
          items: [
            { item: 'Porota (Paratha)', portion: '2 pieces', calories: 300, price: 20 },
            { item: 'Ghugni', portion: '1 large bowl', calories: 280, price: 30 },
            { item: 'Salad', portion: '1 serving', calories: 20, price: 5 }
          ],
          totalCalories: 600,
          totalPrice: 55,
          recipe: '1. Make triangular parathas. 2. Cook boiled yellow peas in a gravy of onion, ginger, garlic, and tomatoes with Bengali garam masala. 3. Garnish with chopped onions and serve hot with the parathas.'
        }
      },
      {
        id: 'wb_dinner_015',
        name: 'Digestive Shukto Meal',
        region: 'west_bengal',
        mealType: 'dinner',
        difficulty: 'medium',
        prepTime: 35,
        budget: 'low',
        healthGoals: ['lose', 'maintain'],
        dietaryTags: ['vegetarian', 'healthy', 'light', 'traditional'],
        seasons: ['summer'],
        ageGroups: ['adults'],
        
        option1: {
          name: 'Shukto aar Ruti',
          description: 'An extremely light and healthy dinner of Roti served with Shukto, a traditional bitter vegetable stew.',
          items: [
            { item: 'Ruti (Chapattis)', portion: '2 pieces', calories: 160, price: 6 },
            { item: 'Shukto', portion: '1 bowl', calories: 120, price: 25 },
            { item: 'Dal', portion: '1 small bowl', calories: 120, price: 15 }
          ],
          totalCalories: 400,
          totalPrice: 46,
          recipe: '1. Cook various vegetables like bitter gourd, raw banana, and drumsticks in a light, milk-based gravy. 2. Temper with radhuni (wild celery seeds) and add a hint of ginger paste. 3. Serve warm with roti for a very light dinner.'
        }
      }
    ],
    
      snacks: [
        {
          id: 'wb_snacks_001',
          name: 'Tea Time Combo',
          region: 'west_bengal',
          mealType: 'snacks',
          difficulty: 'easy',
          prepTime: 10,
          budget: 'low',
          healthGoals: ['maintain'],
          dietaryTags: ['vegetarian'],
          seasons: ['all'],
          ageGroups: ['all'],
          
          option1: {
            name: 'Cha Biscuit',
            description: '1 cup Masala Chai + 2-3 Marie or butter biscuits',
            items: [
              { item: 'Masala Chai', portion: '1 cup', calories: 80, price: 10 },
              { item: 'Biscuits', portion: '3 pieces', calories: 100, price: 5 }
            ],
            totalCalories: 180,
            totalPrice: 15,
            recipe: '1. Brew strong tea with milk, sugar, and spices like ginger and cardamom. 2. Serve hot with your favorite biscuits.'
          }
        },
        
        {
          id: 'wb_snacks_002',
          name: 'Bengali Street Snacks',
          region: 'west_bengal',
          mealType: 'snacks',
          difficulty: 'easy',
          prepTime: 5,
          budget: 'low',
          healthGoals: ['lose', 'maintain'],
          dietaryTags: ['vegetarian', 'street_food', 'vegan', 'healthy'],
          seasons: ['all'],
          ageGroups: ['all'],
          
          option1: {
            name: 'Jhal Muri',
            description: 'A spicy and tangy puffed rice salad with vegetables, chanachur, and mustard oil.',
            items: [
              { item: 'Muri (Puffed Rice)', portion: '1 large bowl', calories: 220, price: 10 },
              { item: 'Veggies & Chanachur', portion: '1/2 cup', calories: 150, price: 10 },
              { item: 'Mustard Oil & Spices', portion: '1 tsp', calories: 45, price: 5 }
            ],
            totalCalories: 415,
            totalPrice: 25,
            recipe: '1. In a container, mix puffed rice with chopped onion, potato, chili, and chanachur (Bombay mix). 2. Drizzle raw mustard oil, add spices, and shake vigorously. 3. Serve immediately.'
          }
        },
        {
          id: 'wb_snacks_003',
          name: 'Rainy Day Fritters',
          region: 'west_bengal',
          mealType: 'snacks',
          difficulty: 'medium',
          prepTime: 20,
          budget: 'low',
          healthGoals: ['gain'],
          dietaryTags: ['vegetarian', 'street_food', 'comfort_food'],
          seasons: ['monsoon', 'winter'],
          ageGroups: ['all'],
          
          option1: {
            name: 'Telebhaja Muri',
            description: 'Assorted fritters (Telebhaja) like Alur Chop and Beguni, served with puffed rice.',
            items: [
              { item: 'Muri (Puffed Rice)', portion: '1 cup', calories: 100, price: 5 },
              { item: 'Alur Chop (Potato Fritter)', portion: '1 piece', calories: 150, price: 7 },
              { item: 'Beguni (Eggplant Fritter)', portion: '1 piece', calories: 120, price: 7 }
            ],
            totalCalories: 370,
            totalPrice: 19,
            recipe: '1. Make a batter of gram flour (besan). 2. Dip sliced eggplant (for Beguni) or spiced mashed potato balls (for Alur Chop) in the batter. 3. Deep fry until golden and crisp. Serve with muri.'
          }
        },
        {
          id: 'wb_snacks_004',
          name: 'Bengali Samosa Delight',
          region: 'west_bengal',
          mealType: 'snacks',
          difficulty: 'medium',
          prepTime: 30,
          budget: 'low',
          healthGoals: ['gain'],
          dietaryTags: ['vegetarian', 'street_food', 'traditional'],
          seasons: ['winter', 'all'],
          ageGroups: ['all'],
          
          option1: {
            name: 'Singara aar Cha',
            description: 'Hot, flaky Bengali samosas, often with a cauliflower and potato filling, served with tea.',
            items: [
              { item: 'Singara (Samosa)', portion: '2 pieces', calories: 300, price: 14 },
              { item: 'Cha (Tea)', portion: '1 cup', calories: 80, price: 7 }
            ],
            totalCalories: 380,
            totalPrice: 21,
            recipe: '1. Prepare a filling of spiced potatoes, peas, and often cauliflower. 2. Stuff into pastry cones and seal. 3. Deep fry on low heat until golden and crisp. Serve with chutney or tea.'
          }
        },
        {
          id: 'wb_snacks_005',
          name: 'Kolkata-Style Momo',
          region: 'west_bengal',
          mealType: 'snacks',
          difficulty: 'medium',
          prepTime: 25,
          budget: 'low',
          healthGoals: ['maintain', 'lose'],
          dietaryTags: ['non-vegetarian_option', 'street_food', 'healthy'],
          seasons: ['all'],
          ageGroups: ['all'],
          
          option1: {
            name: 'Steamed Momos',
            description: 'Tibetan-style steamed dumplings with a chicken or vegetable filling, served with a clear soup and spicy chutney.',
            items: [
              { item: 'Steamed Chicken Momos', portion: '6 pieces', calories: 250, price: 60 },
              { item: 'Clear Soup', portion: '1 small bowl', calories: 30, price: 0 },
              { item: 'Spicy Chutney', portion: '1 tbsp', calories: 20, price: 0 }
            ],
            totalCalories: 300,
            totalPrice: 60,
            recipe: '1. Prepare a filling of minced chicken/vegetables, onion, and ginger. 2. Encase small portions in thin dough wrappers and pleat. 3. Steam for 10-12 minutes. Serve hot with soup and chutney.'
          }
        },
        {
          id: 'wb_snacks_006',
          name: 'Street-Style Chowmein',
          region: 'west_bengal',
          mealType: 'snacks',
          difficulty: 'easy',
          prepTime: 15,
          budget: 'low',
          healthGoals: ['gain', 'maintain'],
          dietaryTags: ['non-vegetarian_option', 'street_food', 'indo-chinese'],
          seasons: ['all'],
          ageGroups: ['all'],
          
          option1: {
            name: 'Egg Chowmein',
            description: 'Stir-fried noodles with scrambled egg, shredded vegetables, and a mix of sauces.',
            items: [
              { item: 'Egg Chowmein', portion: '1 plate', calories: 450, price: 50 }
            ],
            totalCalories: 450,
            totalPrice: 50,
            recipe: '1. Boil noodles. 2. In a hot wok, stir-fry shredded cabbage, carrots, and onions. 3. Add the boiled noodles, soy sauce, vinegar, and chili sauce. 4. Toss well and mix in a scrambled egg.'
          }
        },
        {
          id: 'wb_snacks_007',
          name: 'Simple Toasted Sandwich',
          region: 'west_bengal',
          mealType: 'snacks',
          difficulty: 'easy',
          prepTime: 10,
          budget: 'low',
          healthGoals: ['maintain', 'lose'],
          dietaryTags: ['vegetarian', 'light', 'healthy'],
          seasons: ['all'],
          ageGroups: ['all'],
          
          option1: {
            name: 'Vegetable Toast Sandwich',
            description: 'A simple and healthy sandwich with layers of cucumber, tomato, and onion, toasted until crisp.',
            items: [
              { item: 'Veg Toast Sandwich', portion: '1 whole sandwich', calories: 250, price: 30 }
            ],
            totalCalories: 250,
            totalPrice: 30,
            recipe: '1. Butter two slices of bread. 2. Layer with thin slices of cucumber, tomato, onion, and boiled potato. 3. Sprinkle with salt and pepper. 4. Toast in a sandwich maker or on a tawa until golden brown.'
          }
        },
        {
          id: 'wb_snacks_008',
          name: 'Desi Masala Pasta',
          region: 'west_bengal',
          mealType: 'snacks',
          difficulty: 'easy',
          prepTime: 20,
          budget: 'low',
          healthGoals: ['maintain'],
          dietaryTags: ['vegetarian', 'fusion', 'kids_favorite'],
          seasons: ['all'],
          ageGroups: ['all'],
          
          option1: {
            name: 'Indian-Style Pasta',
            description: 'Penne or macaroni cooked in a tangy Indian-style tomato and onion masala.',
            items: [
              { item: 'Masala Pasta', portion: '1 bowl', calories: 380, price: 60 }
            ],
            totalCalories: 380,
            totalPrice: 60,
            recipe: '1. Boil pasta al dente. 2. Sauté chopped onions, garlic, and tomatoes. Add Indian spices like turmeric and garam masala. 3. Add the boiled pasta and some vegetables like capsicum and corn. 4. Mix well and serve hot.'
          }
        },
        {
          id: 'wb_snacks_009',
          name: 'Kolkata Kathi Roll',
          region: 'west_bengal',
          mealType: 'snacks',
          difficulty: 'medium',
          prepTime: 15,
          budget: 'low',
          healthGoals: ['gain'],
          dietaryTags: ['non-vegetarian_option', 'street_food', 'famous_dish'],
          seasons: ['all'],
          ageGroups: ['all'],
          
          option1: {
            name: 'Egg Roll',
            description: 'The classic Kolkata street food: a flaky paratha coated with egg, filled with onions, chili, and sauces.',
            items: [
              { item: 'Egg Roll', portion: '1 piece', calories: 400, price: 40 }
            ],
            totalCalories: 400,
            totalPrice: 40,
            recipe: '1. Part-cook a paratha on a tawa. 2. Pour a whisked egg over it and flip to cook the egg. 3. Place sliced onions, cucumber, and green chili in the center. 4. Drizzle with tomato and chili sauce, wrap it, and serve.'
          }
        },
        {
          id: 'wb_snacks_010',
          name: 'Hearty Pea Curry Snack',
          region: 'west_bengal',
          mealType: 'snacks',
          difficulty: 'easy',
          prepTime: 10,
          budget: 'low',
          healthGoals: ['maintain', 'lose'],
          dietaryTags: ['vegetarian', 'healthy', 'protein_rich', 'vegan'],
          seasons: ['all'],
          ageGroups: ['all'],
          
          option1: {
            name: 'Ghugni',
            description: 'A simple and nutritious bowl of dried yellow pea curry, garnished with fresh toppings.',
            items: [
              { item: 'Ghugni', portion: '1 plate', calories: 280, price: 25 }
            ],
            totalCalories: 280,
            totalPrice: 25,
            recipe: '1. Serve pre-cooked hot ghugni (yellow pea curry) in a bowl. 2. Garnish generously with finely chopped onions, green chilies, coriander, and a squeeze of lime. 3. Optionally, top with tamarind chutney.'
          }
        },
        {
          id: 'wb_snacks_011',
          name: 'Roasted Fox Nuts',
          region: 'west_ bengal',
          mealType: 'snacks',
          difficulty: 'easy',
          prepTime: 5,
          budget: 'low',
          healthGoals: ['lose', 'maintain'],
          dietaryTags: ['vegetarian', 'vegan_option', 'gluten_free', 'healthy', 'light'],
          seasons: ['all'],
          ageGroups: ['all'],
          
          option1: {
            name: 'Makhana Bhaja',
            description: 'Light and crunchy roasted fox nuts, tossed in a little ghee and spices.',
            items: [
              { item: 'Makhana (Fox Nuts)', portion: '1 large bowl', calories: 180, price: 30 },
              { item: 'Ghee / Oil', portion: '1/2 tsp', calories: 20, price: 2 },
              { item: 'Spices (Black Salt)', portion: 'a pinch', calories: 5, price: 1 }
            ],
            totalCalories: 205,
            totalPrice: 33,
            recipe: '1. In a dry pan on low heat, roast the makhana for 4-5 minutes until they are crisp. 2. Drizzle a tiny amount of ghee (optional) and toss with black salt and pepper. 3. Serve as a guilt-free crunchy snack.'
          }
        },
        {
          id: 'wb_snacks_012',
          name: 'Traditional Warm Mix',
          region: 'west_bengal',
          mealType: 'snacks',
          difficulty: 'easy',
          prepTime: 5,
          budget: 'low',
          healthGoals: ['maintain'],
          dietaryTags: ['vegetarian', 'street_food', 'healthy', 'traditional'],
          seasons: ['winter', 'monsoon'],
          ageGroups: ['all'],
          
          option1: {
            name: 'Ghoti Gorom',
            description: 'A warm, savoury mix of chanachur, peanuts, and chickpeas, tossed with onion, chili and lime.',
            items: [
              { item: 'Chanachur & Peanut Mix', portion: '1 cup', calories: 250, price: 20 },
              { item: 'Onion & Toppings', portion: '2 tbsp', calories: 20, price: 5 }
            ],
            totalCalories: 270,
            totalPrice: 25,
            recipe: '1. Gently warm a mixture of chanachur, roasted peanuts, and boiled chickpeas. 2. Add finely chopped onion, green chilies, and coriander. 3. Squeeze fresh lime juice, add a pinch of special masala, and toss well. Serve warm.'
          }
        },
        {
          id: 'wb_snacks_013',
          name: 'Bengali Fruit Chaat',
          region: 'west_bengal',
          mealType: 'snacks',
          difficulty: 'easy',
          prepTime: 10,
          budget: 'low',
          healthGoals: ['lose', 'maintain'],
          dietaryTags: ['vegetarian', 'vegan', 'healthy', 'raw', 'gluten_free'],
          seasons: ['summer', 'all'],
          ageGroups: ['all'],
          
          option1: {
            name: 'Pholer Chaat',
            description: 'A refreshing mix of seasonal fruits like guava, cucumber, and apple, tossed in black salt and lime.',
            items: [
              { item: 'Mixed Seasonal Fruits', portion: '1 bowl', calories: 120, price: 35 },
              { item: 'Bitnoon (Black Salt) & Lime', portion: '1 serving', calories: 10, price: 5 }
            ],
            totalCalories: 130,
            totalPrice: 40,
            recipe: '1. Chop fruits like guava, apple, cucumber, and pineapple into bite-sized pieces. 2. Sprinkle a generous amount of black salt (bitnoon) and chaat masala. 3. Squeeze half a lime over the fruits and toss everything together. Serve immediately.'
          }
        },
        {
          id: 'wb_snacks_014',
          name: 'Crispy Flattened Rice',
          region: 'west_bengal',
          mealType: 'snacks',
          difficulty: 'easy',
          prepTime: 10,
          budget: 'low',
          healthGoals: ['maintain'],
          dietaryTags: ['vegetarian', 'vegan', 'light', 'healthy', 'gluten_free'],
          seasons: ['all'],
          ageGroups: ['all'],
          
          option1: {
            name: 'Chire Bhaja',
            description: 'Healthy, dry-roasted flattened rice (poha) mixed with peanuts and curry leaves.',
            items: [
              { item: 'Chire (Flattened Rice)', portion: '1 bowl', calories: 200, price: 15 },
              { item: 'Peanuts', portion: '2 tbsp', calories: 80, price: 5 },
              { item: 'Tempering', portion: '1 tsp oil', calories: 45, price: 5 }
            ],
            totalCalories: 325,
            totalPrice: 25,
            recipe: '1. Dry roast thin flattened rice in a heavy-bottomed pan until it becomes crisp and puffs up slightly. 2. In a separate pan, heat a little oil, add mustard seeds, curry leaves, and peanuts, and fry until the peanuts are crunchy. 3. Mix the tempering with the roasted chire and add salt to taste.'
          }
        },
        {
          id: 'wb_snacks_015',
          name: 'Boiled Corn on the Cob',
          region: 'west_bengal',
          mealType: 'snacks',
          difficulty: 'easy',
          prepTime: 15,
          budget: 'low',
          healthGoals: ['lose', 'maintain'],
          dietaryTags: ['vegetarian', 'vegan', 'healthy', 'simple', 'gluten_free'],
          seasons: ['monsoon'],
          ageGroups: ['all'],
          
          option1: {
            name: 'Bhutta Sheddho',
            description: 'A whole corn on the cob, boiled until tender and seasoned with tangy lime and salt.',
            items: [
              { item: 'Corn on the Cob', portion: '1 piece', calories: 120, price: 20 },
              { item: 'Lime & Salt', portion: '1 serving', calories: 5, price: 2 }
            ],
            totalCalories: 125,
            totalPrice: 22,
            recipe: '1. Boil or steam a fresh corn on the cob for 10-15 minutes until the kernels are tender. 2. Take a lime wedge and dip it in a mix of black salt and red chili powder. 3. Rub the seasoned lime all over the hot corn cob and enjoy.'
          }
        }
    ]
  }
};

module.exports = mealTemplates;
