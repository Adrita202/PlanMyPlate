// OPTION 2 MEAL TEMPLATES - Modern Indianised Healthy Meals
// Focus: Light, balanced, easy-to-make modern Indian meals
// Avoid: Very Western items (hummus, salmon, quinoa)
// Use: Accessible Indian alternatives (paneer, sprouts, dals, millets, seasonal vegetables)

console.log('🌟 Loading Option 2 (Modern Indianised Healthy) meal templates...');

const option2MealTemplates = {
  breakfast: [
    {
      id: 'modern_breakfast_001',
      name: 'Vegetable Poha Bowl',
      mealType: 'breakfast',
      difficulty: 'easy',
      prepTime: 15,
      budget: 'medium',
      healthGoals: ['maintain', 'lose'],
      dietaryTags: ['vegetarian', 'healthy'],
      seasons: ['all'],
      ageGroups: ['teens', 'adults'],
      option2: {
        name: 'Vegetable Poha Bowl',
        description: 'Poha with mixed vegetables + Green chutney + Fresh lime water',
        items: [
          { item: 'Poha with vegetables', portion: '1 bowl', price: 25 },
          { item: 'Green chutney', portion: '2 tbsp', price: 5 },
          { item: 'Fresh lime water', portion: '1 glass', price: 5 }
        ],
        totalPrice: 35,
        totalCalories: 320,
        nutrition: {
          protein: 12,
          carbs: 45,
          fat: 8,
          fiber: 6
        },
        recipe: 'Soak poha briefly, sauté with onions, tomatoes, green peas, carrots. Add turmeric, mustard seeds, curry leaves. Serve with mint-coriander chutney and fresh lime water.'
      }
    },
    {
      id: 'modern_breakfast_002',
      name: 'Oats Upma Bowl',
      mealType: 'breakfast',
      difficulty: 'easy',
      prepTime: 12,
      budget: 'medium',
      healthGoals: ['maintain', 'lose'],
      dietaryTags: ['vegetarian', 'healthy'],
      seasons: ['all'],
      ageGroups: ['teens', 'adults'],
      option2: {
        name: 'Oats Upma Bowl',
        description: 'Masala oats with vegetables + Curd + Seasonal fruit',
        items: [
          { item: 'Vegetable oats upma', portion: '1 bowl', price: 30 },
          { item: 'Fresh curd', portion: '1 small bowl', price: 10 },
          { item: 'Seasonal fruit', portion: '1 piece', price: 15 }
        ],
        totalPrice: 55,
        totalCalories: 380,
        nutrition: {
          protein: 15,
          carbs: 50,
          fat: 10,
          fiber: 8
        },
        recipe: 'Dry roast oats, make upma with onions, tomatoes, green beans, carrots. Season with mustard seeds, curry leaves, ginger. Serve with fresh curd and seasonal fruit.'
      }
    },
    {
      id: 'modern_breakfast_003',
      name: 'Tropical Smoothie Bowl',
      mealType: 'breakfast',
      difficulty: 'easy',
      prepTime: 10,
      budget: 'medium',
      healthGoals: ['maintain', 'lose'],
      dietaryTags: ['vegetarian', 'healthy', 'gluten-free'],
      seasons: ['summer', 'all'],
      ageGroups: ['teens', 'adults'],
      option2: {
        name: 'Tropical Smoothie Bowl',
        description: 'Thick smoothie with banana & mango + Toasted nuts & seeds',
        items: [
          { item: 'Banana-Mango Smoothie', portion: '1 bowl', price: 40 },
          { item: 'Mixed nuts & seeds', portion: '1 tbsp', price: 15 }
        ],
        totalPrice: 55,
        totalCalories: 350,
        nutrition: {
          protein: 10,
          carbs: 55,
          fat: 12,
          fiber: 7
        },
        recipe: 'Blend ripe banana, mango pulp, and a splash of milk/yoghurt until thick. Pour into a bowl and top with toasted almonds, chia seeds, and pumpkin seeds.'
      }
    },
    {
      id: 'modern_breakfast_004',
      name: 'Grilled Vegetable & Paneer Sandwich',
      mealType: 'breakfast',
      difficulty: 'easy',
      prepTime: 15,
      budget: 'medium',
      healthGoals: ['maintain', 'gain'],
      dietaryTags: ['vegetarian', 'healthy'],
      seasons: ['all'],
      ageGroups: ['kids', 'teens', 'adults'],
      option2: {
        name: 'Grilled Vegetable & Paneer Sandwich',
        description: 'Whole wheat bread sandwich with veggies & paneer + Glass of milk',
        items: [
          { item: 'Grilled veggie paneer sandwich', portion: '2 pieces', price: 35 },
          { item: 'Glass of milk', portion: '200ml', price: 10 }
        ],
        totalPrice: 45,
        totalCalories: 420,
        nutrition: {
          protein: 22,
          carbs: 40,
          fat: 18,
          fiber: 5
        },
        recipe: 'Layer grated paneer, chopped onions, capsicum, and tomatoes between two whole wheat bread slices with a dash of herbs, then grill until golden brown.'
      }
    },
    {
      id: 'modern_breakfast_005',
      name: 'Quick Rava Idli Platter',
      mealType: 'breakfast',
      difficulty: 'medium',
      prepTime: 20,
      budget: 'low',
      healthGoals: ['maintain', 'lose'],
      dietaryTags: ['vegetarian', 'healthy', 'low-calorie'],
      seasons: ['all'],
      ageGroups: ['all'],
      option2: {
        name: 'Quick Rava Idli Platter',
        description: 'Steamed semolina cakes + Coconut chutney + A banana',
        items: [
          { item: 'Rava Idli', portion: '3 pieces', price: 20 },
          { item: 'Coconut chutney', portion: '2 tbsp', price: 10 },
          { item: 'Banana', portion: '1 piece', price: 5 }
        ],
        totalPrice: 35,
        totalCalories: 280,
        nutrition: {
          protein: 8,
          carbs: 45,
          fat: 6,
          fiber: 4
        },
        recipe: 'Mix rava (semolina), curd, water, and a pinch of fruit salt to make a batter, steam in idli molds for 10-12 minutes, and serve hot with coconut chutney.'
      }
    },
    {
      id: 'modern_breakfast_006',
      name: 'Mixed Vegetable Paratha with Curd',
      mealType: 'breakfast',
      difficulty: 'medium',
      prepTime: 25,
      budget: 'low',
      healthGoals: ['maintain', 'gain'],
      dietaryTags: ['vegetarian'],
      seasons: ['winter', 'all'],
      ageGroups: ['all'],
      option2: {
        name: 'Mixed Vegetable Paratha with Curd',
        description: 'Whole wheat flatbread with veggie stuffing + Bowl of curd + Pickle',
        items: [
          { item: 'Mixed veg paratha', portion: '2 pieces', price: 30 },
          { item: 'Fresh curd', portion: '1 small bowl', price: 10 },
          { item: 'Pickle', portion: '1 tsp', price: 2 }
        ],
        totalPrice: 42,
        totalCalories: 380,
        nutrition: {
          protein: 12,
          carbs: 55,
          fat: 10,
          fiber: 8
        },
        recipe: 'Knead whole wheat dough, stuff with a mix of grated carrots, cabbage, and boiled potatoes with spices, roll out, and cook on a tawa with minimal oil.'
      }
    },
    {
      id: 'modern_breakfast_007',
      name: 'Muesli & Fruit Bowl',
      mealType: 'breakfast',
      difficulty: 'easy',
      prepTime: 5,
      budget: 'medium',
      healthGoals: ['maintain', 'lose'],
      dietaryTags: ['vegetarian', 'healthy', 'quick'],
      seasons: ['all'],
      ageGroups: ['teens', 'adults'],
      option2: {
        name: 'Muesli & Fruit Bowl',
        description: 'A bowl of muesli with milk + Chopped seasonal fruits + Nuts',
        items: [
          { item: 'Muesli with milk', portion: '1 bowl', price: 35 },
          { item: 'Chopped apple/banana', portion: '1/2 cup', price: 10 },
          { item: 'Almonds & Walnuts', portion: '4-5 pieces', price: 10 }
        ],
        totalPrice: 55,
        totalCalories: 340,
        nutrition: {
          protein: 10,
          carbs: 50,
          fat: 12,
          fiber: 6
        },
        recipe: 'In a bowl, combine muesli, pour cold or warm milk, and top with freshly chopped seasonal fruits and a few nuts for extra crunch.'
      }
    },
    {
      id: 'modern_breakfast_008',
      name: 'Paneer Bhurji with Toast',
      mealType: 'breakfast',
      difficulty: 'easy',
      prepTime: 15,
      budget: 'medium',
      healthGoals: ['maintain', 'gain', 'protein-rich'],
      dietaryTags: ['vegetarian', 'healthy', 'protein-rich'],
      seasons: ['all'],
      ageGroups: ['teens', 'adults'],
      option2: {
        name: 'Paneer Bhurji with Toast',
        description: 'Indian scrambled cottage cheese + Toasted whole wheat bread + Fresh juice',
        items: [
          { item: 'Paneer bhurji', portion: '1 cup', price: 40 },
          { item: 'Toasted bread', portion: '2 slices', price: 5 },
          { item: 'Fresh orange juice', portion: '1 glass', price: 20 }
        ],
        totalPrice: 65,
        totalCalories: 450,
        nutrition: {
          protein: 25,
          carbs: 35,
          fat: 22,
          fiber: 4
        },
        recipe: 'Sauté onions, tomatoes, and spices, then add crumbled paneer and cook for a few minutes; serve hot with toasted whole wheat bread.'
      }
    },
    {
      id: 'modern_breakfast_009',
      name: 'Besan Cheela with Mint Chutney',
      mealType: 'breakfast',
      difficulty: 'easy',
      prepTime: 20,
      budget: 'low',
      healthGoals: ['maintain', 'lose', 'protein-rich'],
      dietaryTags: ['vegetarian', 'healthy', 'gluten-free', 'vegan'],
      seasons: ['all'],
      ageGroups: ['all'],
      option2: {
        name: 'Besan Cheela with Mint Chutney',
        description: 'Savory gram flour pancakes + Mint-coriander chutney + A cup of tea',
        items: [
          { item: 'Besan cheela (with veggies)', portion: '2 pieces', price: 25 },
          { item: 'Mint chutney', portion: '2 tbsp', price: 5 },
          { item: 'Masala Chai', portion: '1 cup', price: 10 }
        ],
        totalPrice: 40,
        totalCalories: 320,
        nutrition: {
          protein: 15,
          carbs: 40,
          fat: 8,
          fiber: 6
        },
        recipe: 'Make a batter of besan (gram flour), water, chopped onions, tomatoes, and spices; pour on a hot tawa to make thin pancakes and cook until golden.'
      }
    },
    {
      id: 'modern_breakfast_010',
      name: 'Fruit & Nut Oatmeal Porridge',
      mealType: 'breakfast',
      difficulty: 'easy',
      prepTime: 10,
      budget: 'medium',
      healthGoals: ['maintain', 'lose', 'heart-healthy'],
      dietaryTags: ['vegetarian', 'healthy', 'high-fiber'],
      seasons: ['all'],
      ageGroups: ['all'],
      option2: {
        name: 'Fruit & Nut Oatmeal Porridge',
        description: 'Warm oatmeal porridge + Topped with fruits & nuts + Drizzle of honey',
        items: [
          { item: 'Oatmeal porridge', portion: '1 bowl', price: 30 },
          { item: 'Banana and pomegranate seeds', portion: '1/2 cup', price: 15 },
          { item: 'Honey', portion: '1 tsp', price: 5 }
        ],
        totalPrice: 50,
        totalCalories: 360,
        nutrition: {
          protein: 12,
          carbs: 55,
          fat: 10,
          fiber: 8
        },
        recipe: 'Cook rolled oats with milk or water until creamy, transfer to a bowl, top with sliced banana, pomegranate seeds, a few almonds, and a drizzle of honey.'
      }
    },
    {
      id: "modern_breakfast_011",
      name: "Stuffed Cheesy Veggie Omelette Roll",
      mealType: "breakfast",
      difficulty: "easy",
      prepTime: 12,
      budget: "medium",
      healthGoals: ["maintain", "gain", "protein-rich"],
      dietaryTags: ["vegetarian", "healthy", "protein-rich"],
      seasons: ["all"],
      ageGroups: ["teens", "adults"],
      option2: {
        name: "Stuffed Cheesy Veggie Omelette Roll",
        description: "Fluffy masala omelette rolled with sautéed veggies and melting cheese + Cold coffee",
        items: [
          { item: "Cheesy veggie omelette roll", portion: "1 roll", price: 50 },
          { item: "Cold coffee", portion: "1 glass", price: 25 }
        ],
        totalPrice: 75,
        totalCalories: 480,
        nutrition: { protein: 28, carbs: 32, fat: 24, fiber: 3 },
        recipe: "Beat eggs with salt, pepper, and chilli flakes. Cook with chopped capsicum, onion, and tomato. Add grated cheese, roll and serve with chilled cold coffee."
      }
    },
    {
      id: "modern_breakfast_012",
      name: "Mini Masala Uttapam Bites",
      mealType: "breakfast",
      difficulty: "easy",
      prepTime: 15,
      budget: "low",
      healthGoals: ["lose", "maintain"],
      dietaryTags: ["vegetarian", "healthy", "gluten-free"],
      seasons: ["all"],
      ageGroups: ["teens", "adults", "kids"],
      option2: {
        name: "Mini Masala Uttapam Bites",
        description: "Small uttapams topped with colourful veggies and cheese drizzle + Herbal iced tea",
        items: [
          { item: "Mini masala uttapam bites", portion: "6 pieces", price: 45 },
          { item: "Herbal iced tea", portion: "1 glass", price: 15 }
        ],
        totalPrice: 60,
        totalCalories: 300,
        nutrition: { protein: 8, carbs: 48, fat: 9, fiber: 5 },
        recipe: "Pour dosa batter in small rounds, top with onion, tomato, capsicum, and a light cheese drizzle. Cook both sides and serve with herbal iced tea."
      }
    },
    {
      id: "modern_breakfast_013",
      name: "Chocolate-Banana Overnight Oats",
      mealType: "breakfast",
      difficulty: "easy",
      prepTime: 5,
      budget: "medium",
      healthGoals: ["maintain", "gain"],
      dietaryTags: ["vegetarian", "healthy", "fiber-rich"],
      seasons: ["summer", "winter"],
      ageGroups: ["teens", "adults"],
      option2: {
        name: "Chocolate-Banana Overnight Oats",
        description: "Creamy oats soaked overnight with cocoa, banana, and nuts + Chilled milk",
        items: [
          { item: "Chocolate-banana oats", portion: "1 jar", price: 55 },
          { item: "Chilled milk", portion: "1 glass", price: 15 }
        ],
        totalPrice: 70,
        totalCalories: 420,
        nutrition: { protein: 12, carbs: 58, fat: 14, fiber: 7 },
        recipe: "Mix rolled oats, milk, cocoa powder, sliced banana, and honey in a jar. Refrigerate overnight. Top with chopped nuts before serving."
      }
    },
    {
      id: "modern_breakfast_014",
      name: "Aloo Tikki Burger",
      mealType: "breakfast",
      difficulty: "easy",
      prepTime: 15,
      budget: "medium",
      healthGoals: ["maintain", "gain"],
      dietaryTags: ["vegetarian"],
      seasons: ["all"],
      ageGroups: ["teens", "kids"],
      option2: {
        name: "Aloo Tikki Burger",
        description: "Crispy potato patty in a soft bun with chutney-mayo spread + Sweet lassi shot",
        items: [
          { item: "Aloo tikki burger", portion: "1 burger", price: 60 },
          { item: "Sweet lassi shot", portion: "1 small glass", price: 15 }
        ],
        totalPrice: 75,
        totalCalories: 510,
        nutrition: { protein: 9, carbs: 65, fat: 22, fiber: 6 },
        recipe: "Shallow-fry aloo tikki, place inside a toasted bun with lettuce, onion, chutney-mayo mix. Serve with chilled sweet lassi shot."
      }
    },
    {
      id: "modern_breakfast_015",
      name: "Paneer & Spinach Open Toast",
      mealType: "breakfast",
      difficulty: "easy",
      prepTime: 10,
      budget: "medium",
      healthGoals: ["maintain", "protein-rich"],
      dietaryTags: ["vegetarian", "healthy", "protein-rich"],
      seasons: ["all"],
      ageGroups: ["teens", "adults"],
      option2: {
        name: "Paneer & Spinach Open Toast",
        description: "Toasted bread topped with herbed paneer and sautéed spinach + Fresh watermelon juice",
        items: [
          { item: "Paneer & spinach toast", portion: "2 slices", price: 50 },
          { item: "Watermelon juice", portion: "1 glass", price: 20 }
        ],
        totalPrice: 70,
        totalCalories: 390,
        nutrition: { protein: 20, carbs: 38, fat: 14, fiber: 5 },
        recipe: "Sauté spinach with garlic, salt, pepper. Spread over toasted bread, top with herbed crumbled paneer. Serve with chilled watermelon juice."
      }
    },
      {
        id: 'modern_breakfast_016',
        name: 'Simple Veggie Sandwich',
        mealType: 'breakfast',
        difficulty: 'easy',
        prepTime: 10,
        budget: 'low',
        healthGoals: ['maintain', 'lose'],
        dietaryTags: ['vegetarian', 'healthy', 'light'],
        seasons: ['all'],
        ageGroups: ['all'],
        option2: {
          name: 'Classic Vegetable Sandwich',
          description: 'A no-cook sandwich with fresh vegetable slices, served with black coffee.',
          items: [
            { item: 'Vegetable Sandwich', portion: '1 whole', price: 30 },
            { item: 'Black Coffee', portion: '1 cup', price: 15 }
          ],
          totalPrice: 45,
          totalCalories: 320,
          nutrition: {
            protein: 8,
            carbs: 50,
            fat: 8,
            fiber: 7
          },
          recipe: 'Lightly butter two bread slices. Layer with thin slices of cucumber, tomato, and onion. Sprinkle with salt, pepper, and chaat masala. Cut diagonally and serve.'
        }
      },
      {
        id: 'modern_breakfast_017',
        name: 'Quick Cheese Toast',
        mealType: 'breakfast',
        difficulty: 'easy',
        prepTime: 5,
        budget: 'low',
        healthGoals: ['maintain', 'gain'],
        dietaryTags: ['vegetarian', 'quick_meal'],
        seasons: ['all'],
        ageGroups: ['all'],
        option2: {
          name: 'Open Cheese Toast',
          description: 'A single slice of bread topped with melted cheese, perfect for a quick bite.',
          items: [
            { item: 'Cheese Toast Slices', portion: '2 pieces', price: 35 }
          ],
          totalPrice: 35,
          totalCalories: 280,
          nutrition: {
            protein: 12,
            carbs: 32,
            fat: 11,
            fiber: 2
          },
          recipe: 'Place a slice of cheese on each bread slice. Toast on a hot tawa (pan) or in an oven/air fryer until the bread is crisp and the cheese is melted and bubbly. Sprinkle with chili flakes or oregano.'
        }
      },
      {
        id: 'modern_breakfast_018',
        name: 'Creamy Corn & Cheese Sandwich',
        mealType: 'breakfast',
        difficulty: 'easy',
        prepTime: 15,
        budget: 'medium',
        healthGoals: ['gain'],
        dietaryTags: ['vegetarian', 'kids_favorite'],
        seasons: ['all'],
        ageGroups: ['all'],
        option2: {
          name: 'Grilled Corn Cheese Sandwich',
          description: 'A warm and gooey grilled sandwich with a creamy sweet corn and cheese filling.',
          items: [
            { item: 'Corn Cheese Sandwich', portion: '1 whole', price: 55 },
            { item: 'Tomato Ketchup', portion: '2 tbsp', price: 5 }
          ],
          totalPrice: 60,
          totalCalories: 410,
          nutrition: {
            protein: 15,
            carbs: 45,
            fat: 18,
            fiber: 4
          },
          recipe: 'In a bowl, mix boiled sweet corn, grated cheese, finely chopped capsicum, a spoon of mayonnaise, salt, and pepper. Spread the mixture between two bread slices. Grill until golden brown and crisp.'
        }
      },
      {
        id: 'modern_breakfast_019',
        name: 'Classic Chicken Sandwich',
        mealType: 'breakfast',
        difficulty: 'easy',
        prepTime: 15,
        budget: 'medium',
        healthGoals: ['maintain', 'gain', 'high_protein'],
        dietaryTags: ['non-vegetarian'],
        seasons: ['all'],
        ageGroups: ['teens', 'adults'],
        option2: {
          name: 'Chicken Mayo Sandwich',
          description: 'A simple and satisfying cold sandwich with a creamy shredded chicken filling.',
          items: [
            { item: 'Chicken Sandwich', portion: '1 whole', price: 65 }
          ],
          totalPrice: 65,
          totalCalories: 420,
          nutrition: {
            protein: 25,
            carbs: 40,
            fat: 18,
            fiber: 3
          },
          recipe: 'Mix shredded boiled chicken with 2-3 tablespoons of mayonnaise, crushed black pepper, and salt. Add finely chopped celery or onion for extra crunch. Spread the filling between two slices of bread.'
        }
      },
      {
        id: 'modern_breakfast_020',
        name: 'High-Protein Power Sandwich',
        mealType: 'breakfast',
        difficulty: 'easy',
        prepTime: 20,
        budget: 'medium',
        healthGoals: ['high_protein', 'gain', 'muscle_building'],
        dietaryTags: ['non-vegetarian', 'high_protein'],
        seasons: ['all'],
        ageGroups: ['adults'],
        option2: {
          name: 'Egg & Chicken Salad Sandwich',
          description: 'A protein-packed sandwich with both chicken and egg, ideal for a post-workout meal.',
          items: [
            { item: 'Egg Chicken Sandwich', portion: '1 whole', price: 80 }
          ],
          totalPrice: 80,
          totalCalories: 480,
          nutrition: {
            protein: 35,
            carbs: 40,
            fat: 20,
            fiber: 3
          },
          recipe: 'Combine shredded boiled chicken and roughly chopped boiled eggs in a bowl. Mix with Greek yogurt or mayonnaise for creaminess. Season with salt, pepper, and a pinch of paprika. Serve on whole wheat bread.'
        }
      },
      {
        id: 'modern_breakfast_021',
        name: 'Masala Omelette Sandwich',
        mealType: 'breakfast',
        difficulty: 'easy',
        prepTime: 10,
        budget: 'low',
        healthGoals: ['maintain', 'high_protein'],
        dietaryTags: ['eggetarian', 'quick_meal'],
        seasons: ['all'],
        ageGroups: ['all'],
        option2: {
          name: 'Indian Omelette Sandwich',
          description: 'A fluffy, spicy Indian-style omelette folded between two slices of bread.',
          items: [
            { item: 'Omelette Sandwich', portion: '1 whole', price: 40 }
          ],
          totalPrice: 40,
          totalCalories: 380,
          nutrition: {
            protein: 20,
            carbs: 35,
            fat: 18,
            fiber: 4
          },
          recipe: 'Whisk two eggs with finely chopped onion, tomato, green chilies, coriander, and salt. Cook the omelette on a pan. Just before it sets, place two bread slices on top. Flip, fold the omelette inside, and serve hot.'
        }
      }
    ],
    lunch: [
    {
      id: 'modern_lunch_001',
      name: 'Grilled Paneer Rice Bowl',
      mealType: 'lunch',
      difficulty: 'medium',
      prepTime: 25,
      budget: 'medium',
      healthGoals: ['maintain', 'gain'],
      dietaryTags: ['vegetarian', 'healthy'],
      seasons: ['all'],
      ageGroups: ['teens', 'adults'],
      option2: {
        name: 'Grilled Paneer Rice Bowl',
        description: 'Grilled paneer + Jeera rice + Sautéed vegetables + Raita',
        items: [
          { item: 'Grilled paneer', portion: '100g', price: 40 },
          { item: 'Jeera rice', portion: '1 bowl', price: 15 },
          { item: 'Sautéed mixed vegetables', portion: '1 small bowl', price: 20 },
          { item: 'Cucumber raita', portion: '1 small bowl', price: 10 }
        ],
        totalPrice: 85,
        totalCalories: 450,
        nutrition: { protein: 22, carbs: 55, fat: 12, fiber: 8 },
        recipe: 'Marinate paneer with spices and grill. Prepare jeera rice with cumin tempering. Sauté seasonal vegetables lightly. Make refreshing cucumber raita with mint.'
      }
    },
    {
      id: 'modern_lunch_002',
      name: 'Homestyle Veg Fried Rice',
      mealType: 'lunch',
      difficulty: 'easy',
      prepTime: 20,
      budget: 'low',
      healthGoals: ['maintain'],
      dietaryTags: ['vegetarian'],
      seasons: ['all'],
      ageGroups: ['kids', 'teens', 'adults'],
      option2: {
        name: 'Homestyle Veg Fried Rice',
        description: 'Veg fried rice + Cucumber salad + Glass of buttermilk (chaas)',
        items: [
          { item: 'Vegetable fried rice', portion: '1 large bowl', price: 25 },
          { item: 'Cucumber salad', portion: '1 small bowl', price: 10 },
          { item: 'Buttermilk (Chaas)', portion: '1 glass', price: 10 }
        ],
        totalPrice: 45,
        totalCalories: 380,
        nutrition: { protein: 12, carbs: 65, fat: 8, fiber: 6 },
        recipe: 'Sauté chopped carrots, beans, and capsicum in a little oil. Add cooked rice, a dash of soy sauce and black pepper, and stir-fry on high heat.'
      }
    },
    {
      id: 'modern_lunch_003',
      name: 'Millet Khichdi Bowl',
      mealType: 'lunch',
      difficulty: 'easy',
      prepTime: 30,
      budget: 'medium',
      healthGoals: ['lose', 'maintain'],
      dietaryTags: ['vegetarian', 'healthy', 'gluten-free'],
      seasons: ['all'],
      ageGroups: ['all'],
      option2: {
        name: 'Millet Khichdi Bowl',
        description: 'Foxtail millet & moong dal khichdi with vegetables + Plain curd + Roasted papad',
        items: [
          { item: 'Millet khichdi', portion: '1 bowl', price: 35 },
          { item: 'Plain curd', portion: '1 small bowl', price: 10 },
          { item: 'Roasted papad', portion: '1 piece', price: 5 }
        ],
        totalPrice: 50,
        totalCalories: 320,
        nutrition: { protein: 15, carbs: 45, fat: 6, fiber: 10 },
        recipe: 'Pressure cook foxtail millet and moong dal with turmeric, chopped vegetables like carrots and peas, and a simple tempering of cumin and ghee.'
      }
    },
    {
      id: 'modern_lunch_004',
      name: 'Paneer & Veggie Wrap',
      mealType: 'lunch',
      difficulty: 'easy',
      prepTime: 15,
      budget: 'medium',
      healthGoals: ['maintain', 'gain'],
      dietaryTags: ['vegetarian'],
      seasons: ['all'],
      ageGroups: ['teens', 'adults'],
      option2: {
        name: 'Paneer & Veggie Wrap',
        description: 'Whole wheat roti wrap with spiced paneer & veggie filling + Mint chutney',
        items: [
          { item: 'Paneer veggie wrap', portion: '1 large wrap', price: 45 },
          { item: 'Mint chutney', portion: '2 tbsp', price: 5 }
        ],
        totalPrice: 50,
        totalCalories: 420,
        nutrition: { protein: 18, carbs: 55, fat: 12, fiber: 8 },
        recipe: 'Sauté crumbled paneer with onions, capsicum, and spices. Spread mint chutney on a whole wheat roti, add the filling, and roll tightly.'
      }
    },
    {
      id: 'modern_lunch_005',
      name: 'South Indian Lemon Rice Platter',
      mealType: 'lunch',
      difficulty: 'easy',
      prepTime: 20,
      budget: 'low',
      healthGoals: ['maintain'],
      dietaryTags: ['vegetarian', 'vegan'],
      seasons: ['summer', 'all'],
      ageGroups: ['all'],
      option2: {
        name: 'South Indian Lemon Rice Platter',
        description: 'Tangy lemon rice + Roasted potato fry + A small banana',
        items: [
          { item: 'Lemon Rice', portion: '1 bowl', price: 20 },
          { item: 'Potato fry', portion: '1/2 bowl', price: 15 },
          { item: 'Banana', portion: '1 piece', price: 5 }
        ],
        totalPrice: 40,
        totalCalories: 350,
        nutrition: { protein: 8, carbs: 70, fat: 5, fiber: 4 },
        recipe: 'Prepare a tempering of mustard seeds, lentils, peanuts, and curry leaves. Mix with cooked rice, lemon juice, and turmeric. Serve with a simple potato fry.'
      }
    },
    {
      id: 'modern_lunch_006',
      name: 'Cooling Curd Rice Combo',
      mealType: 'lunch',
      difficulty: 'easy',
      prepTime: 10,
      budget: 'low',
      healthGoals: ['maintain'],
      dietaryTags: ['vegetarian', 'gluten-free'],
      seasons: ['summer'],
      ageGroups: ['all'],
      option2: {
        name: 'Cooling Curd Rice Combo',
        description: 'Classic curd rice + Carrot-cucumber salad + Pickle',
        items: [
          { item: 'Curd Rice', portion: '1 large bowl', price: 30 },
          { item: 'Carrot-cucumber salad', portion: '1 small bowl', price: 10 },
          { item: 'Pickle', portion: '1 tsp', price: 2 }
        ],
        totalPrice: 42,
        totalCalories: 280,
        nutrition: { protein: 8, carbs: 45, fat: 6, fiber: 3 },
        recipe: 'Mash cooked rice with curd and a little milk, add a tempering of mustard seeds and curry leaves, and mix in pomegranate seeds. Serve chilled.'
      }
    },
    {
      id: 'modern_lunch_007',
      name: 'Classic Dal & Brown Rice Thali',
      mealType: 'lunch',
      difficulty: 'medium',
      prepTime: 30,
      budget: 'low',
      healthGoals: ['maintain', 'lose'],
      dietaryTags: ['vegetarian', 'healthy', 'high-fiber'],
      seasons: ['all'],
      ageGroups: ['teens', 'adults'],
      option2: {
        name: 'Classic Dal & Brown Rice Thali',
        description: 'Toor dal tadka + Steamed brown rice + Bhindi fry + Simple salad',
        items: [
          { item: 'Toor Dal Tadka', portion: '1 bowl', price: 20 },
          { item: 'Brown Rice', portion: '1 bowl', price: 20 },
          { item: 'Bhindi Fry', portion: '1/2 bowl', price: 15 },
          { item: 'Onion-tomato salad', portion: '1 small plate', price: 10 }
        ],
        totalPrice: 65,
        totalCalories: 480,
        nutrition: { protein: 20, carbs: 75, fat: 8, fiber: 15 },
        recipe: 'Pressure cook toor dal. Prepare a tadka with ghee, cumin, garlic, and red chilli. Serve with fluffy brown rice, okra stir-fry, and a fresh salad.'
      }
    },
    {
      id: 'modern_lunch_008',
      name: 'Rajma Chawal Bowl',
      mealType: 'lunch',
      difficulty: 'medium',
      prepTime: 40,
      budget: 'medium',
      healthGoals: ['maintain', 'gain', 'protein-rich'],
      dietaryTags: ['vegetarian', 'healthy', 'gluten-free'],
      seasons: ['winter', 'all'],
      ageGroups: ['teens', 'adults'],
      option2: {
        name: 'Rajma Chawal Bowl',
        description: 'Homestyle rajma curry + Steamed basmati rice + Onion salad',
        items: [
          { item: 'Rajma curry', portion: '1 bowl', price: 30 },
          { item: 'Basmati rice', portion: '1 bowl', price: 20 },
          { item: 'Onion salad with lemon', portion: '1 small plate', price: 5 }
        ],
        totalPrice: 55,
        totalCalories: 520,
        nutrition: { protein: 25, carbs: 85, fat: 10, fiber: 12 },
        recipe: 'Cook soaked kidney beans in an onion-tomato gravy with Indian spices. Serve hot over steamed basmati rice with a side of sliced onions and lemon.'
      }
    },
    {
      id: 'modern_lunch_009',
      name: 'Tawa Sabzi with Multigrain Roti',
      mealType: 'lunch',
      difficulty: 'medium',
      prepTime: 25,
      budget: 'medium',
      healthGoals: ['maintain', 'lose'],
      dietaryTags: ['vegetarian', 'healthy'],
      seasons: ['all'],
      ageGroups: ['adults'],
      option2: {
        name: 'Tawa Sabzi with Multigrain Roti',
        description: 'Mixed vegetables stir-fried on a tawa + 2 multigrain rotis + Boondi raita',
        items: [
          { item: 'Tawa mixed vegetables', portion: '1 bowl', price: 30 },
          { item: 'Multigrain Roti', portion: '2 pieces', price: 15 },
          { item: 'Boondi Raita', portion: '1 small bowl', price: 10 }
        ],
        totalPrice: 55,
        totalCalories: 380,
        nutrition: { protein: 12, carbs: 55, fat: 10, fiber: 8 },
        recipe: 'Lightly cook and stir-fry vegetables like bell peppers, onions, tomatoes, and okra on a flat pan (tawa) with pav bhaji masala. Serve with rotis and raita.'
      }
    },
    {
      id: 'modern_lunch_010',
      name: 'Chickpea Salad Bowl',
      mealType: 'lunch',
      difficulty: 'easy',
      prepTime: 15,
      budget: 'medium',
      healthGoals: ['lose', 'maintain'],
      dietaryTags: ['vegetarian', 'healthy', 'vegan', 'gluten-free'],
      seasons: ['summer'],
      ageGroups: ['teens', 'adults'],
      option2: {
        name: 'Chickpea Salad Bowl',
        description: 'Refreshing salad with boiled chickpeas, veggies, and a lemon dressing + Fresh lime soda',
        items: [
          { item: 'Chickpea & veggie salad', portion: '1 large bowl', price: 50 },
          { item: 'Fresh lime soda (sweet/salty)', portion: '1 glass', price: 15 }
        ],
        totalPrice: 65,
        totalCalories: 320,
        nutrition: { protein: 15, carbs: 45, fat: 8, fiber: 12 },
        recipe: 'Toss boiled chickpeas with chopped cucumber, tomatoes, onions, and coriander. Drizzle with a dressing of lemon juice, olive oil, and chaat masala.'
      }
    },
    {
      id: 'modern_lunch_011',
      name: 'Healthy Veg Dalia',
      mealType: 'lunch',
      difficulty: 'easy',
      prepTime: 25,
      budget: 'very_low',
      healthGoals: ['lose', 'maintain', 'high_fiber'],
      dietaryTags: ['vegetarian', 'healthy', 'one-pot_meal', 'diabetic_friendly'],
      seasons: ['all'],
      ageGroups: ['all'],
      option2: {
        name: 'Vegetable Dalia Khichdi',
        description: 'A nutritious and filling one-pot meal of savory broken wheat with mixed vegetables.',
        items: [
          { item: 'Dalia Khichdi', portion: '1 large bowl', price: 30 }
        ],
        totalPrice: 30,
        totalCalories: 350,
        nutrition: { protein: 12, carbs: 60, fat: 7, fiber: 10 },
        recipe: 'Pressure cook broken wheat (dalia) and moong dal with finely chopped vegetables like carrots, peas, and beans. Temper with cumin seeds, turmeric, and asafoetida. Serve hot.'
      }
    },
    {
      id: 'modern_lunch_012',
      name: 'Soya Chunk Pulao',
      mealType: 'lunch',
      difficulty: 'easy',
      prepTime: 20,
      budget: 'very_low',
      healthGoals: ['maintain', 'high_protein', 'muscle_building'],
      dietaryTags: ['vegetarian', 'vegan', 'high_protein'],
      seasons: ['all'],
      ageGroups: ['all'],
      option2: {
        name: 'One-Pot Soya Pulao',
        description: 'A simple and protein-rich rice dish made with soya chunks and basic spices.',
        items: [
          { item: 'Soya Pulao', portion: '1 plate', price: 35 }
        ],
        totalPrice: 35,
        totalCalories: 420,
        nutrition: { protein: 18, carbs: 75, fat: 6, fiber: 5 },
        recipe: 'Soak soya chunks in hot water, then squeeze dry. Sauté with onions, ginger-garlic paste, and whole spices. Add rice and water, and cook until done. Can be made in a pressure cooker.'
      }
    },
    {
      id: 'modern_lunch_013',
      name: 'Simple Egg Curry Bowl',
      mealType: 'lunch',
      difficulty: 'easy',
      prepTime: 20,
      budget: 'low',
      healthGoals: ['maintain', 'high_protein'],
      dietaryTags: ['eggetarian', 'comfort_food'],
      seasons: ['all'],
      ageGroups: ['all'],
      option2: {
        name: 'Single Egg Curry with Rice',
        description: 'The ultimate budget meal: hot steamed rice with a simple, homestyle single egg curry.',
        items: [
          { item: 'Steamed Rice', portion: '1 plate', price: 10 },
          { item: 'Single Egg Curry', portion: '1 egg in gravy', price: 25 }
        ],
        totalPrice: 35,
        totalCalories: 450,
        nutrition: { protein: 15, carbs: 70, fat: 12, fiber: 2 },
        recipe: 'Make a quick gravy by sautéing onion, tomato, ginger, and basic spices. Add a boiled egg and simmer for a few minutes. Serve hot with steamed rice.'
      }
    },
    {
      id: 'modern_lunch_014',
      name: 'Comfort Lentil Rice Bowl',
      mealType: 'lunch',
      difficulty: 'easy',
      prepTime: 15,
      budget: 'very_low',
      healthGoals: ['maintain', 'lose'],
      dietaryTags: ['vegetarian', 'simple', 'comfort_food', 'vegan_option'],
      seasons: ['all'],
      ageGroups: ['all'],
      option2: {
        name: 'Dal Bhaat Aloo Sheddho',
        description: 'A soulful and minimal meal of red lentils (masoor dal), rice, and Bengali-style mashed potato.',
        items: [
          { item: 'Rice with Dal', portion: '1 plate', price: 20 },
          { item: 'Aloo Sheddho (Mashed Potato)', portion: '2 tbsp', price: 5 }
        ],
        totalPrice: 25,
        totalCalories: 400,
        nutrition: { protein: 14, carbs: 80, fat: 4, fiber: 6 },
        recipe: 'Boil masoor dal and rice. Mash a boiled potato with salt, chopped onion, green chili, and a drop of raw mustard oil. Serve everything together.'
      }
    },
    {
      id: 'modern_lunch_015',
      name: 'Quick Veggie Noodles',
      mealType: 'lunch',
      difficulty: 'easy',
      prepTime: 10,
      budget: 'very_low',
      healthGoals: ['maintain'],
      dietaryTags: ['vegetarian', 'quick_meal', 'student_meal'],
      seasons: ['all'],
      ageGroups: ['teens', 'adults'],
      option2: {
        name: 'Masala Instant Noodles with Veggies',
        description: 'A quick fix lunch of instant noodles jazzed up with some easily available vegetables.',
        items: [
          { item: 'Vegetable Masala Noodles', portion: '1 bowl', price: 25 }
        ],
        totalPrice: 25,
        totalCalories: 380,
        nutrition: { protein: 9, carbs: 55, fat: 14, fiber: 4 },
        recipe: 'While boiling water for instant noodles, add finely chopped carrots, peas, or beans. Add the noodles and tastemaker. Cook for 2-3 minutes. Serve hot.'
      }
    },
    {
      id: 'modern_lunch_016',
      name: 'Cooling Curd Rice',
      mealType: 'lunch',
      difficulty: 'easy',
      prepTime: 5,
      budget: 'very_low',
      healthGoals: ['maintain', 'digestive_health'],
      dietaryTags: ['vegetarian', 'simple', 'probiotic', 'gluten_free'],
      seasons: ['summer'],
      ageGroups: ['all'],
      option2: {
        name: 'Doi Bhaat (Curd Rice)',
        description: 'A simple and cooling lunch made with leftover rice and yogurt, perfect for hot days.',
        items: [
          { item: 'Curd Rice', portion: '1 bowl', price: 25 },
          { item: 'Pickle', portion: '1 tsp', price: 2 }
        ],
        totalPrice: 27,
        totalCalories: 360,
        nutrition: { protein: 10, carbs: 65, fat: 6, fiber: 1 },
        recipe: 'Mash cooked leftover rice. Mix thoroughly with yogurt and salt. For an optional tempering (tadka), heat oil and splutter mustard seeds and curry leaves, then add to the rice. Serve cool.'
      }
    }
  ],
  dinner: [
    {
      id: 'modern_dinner_001',
      name: 'Grilled Chicken Rice',
      mealType: 'dinner',
      difficulty: 'medium',
      prepTime: 30,
      budget: 'medium',
      healthGoals: ['maintain', 'gain'],
      dietaryTags: ['non_vegetarian', 'healthy'],
      seasons: ['all'],
      ageGroups: ['teens', 'adults'],
      option2: {
        name: 'Grilled Chicken Rice',
        description: 'Grilled chicken + Brown rice + Sautéed vegetables + Soup',
        items: [
          { item: 'Grilled chicken breast', portion: '100g', price: 60 },
          { item: 'Brown rice', portion: '1 small bowl', price: 18 },
          { item: 'Sautéed vegetables', portion: '1 small bowl', price: 15 },
          { item: 'Clear chicken soup', portion: '1 bowl', price: 20 }
        ],
        totalPrice: 113,
        totalCalories: 480,
        nutrition: { protein: 35, carbs: 45, fat: 15, fiber: 6 },
        recipe: 'Marinate chicken with Indian spices and grill. Cook brown rice. Lightly sauté seasonal vegetables with minimal oil. Prepare clear soup with chicken stock and vegetables.'
      }
    },
    {
      id: 'modern_dinner_002',
      name: 'Paneer Stir-fry with Roti',
      mealType: 'dinner',
      difficulty: 'easy',
      prepTime: 20,
      budget: 'medium',
      healthGoals: ['maintain', 'lose'],
      dietaryTags: ['vegetarian', 'healthy'],
      seasons: ['all'],
      ageGroups: ['all'],
      option2: {
        name: 'Paneer Stir-fry with Roti',
        description: 'Paneer & bell pepper stir-fry + 2 Phulkas + Cucumber salad',
        items: [
          { item: 'Paneer & bell pepper stir-fry', portion: '1 bowl', price: 45 },
          { item: 'Phulka (Roti)', portion: '2 pieces', price: 10 },
          { item: 'Cucumber salad', portion: '1 small plate', price: 10 }
        ],
        totalPrice: 65,
        recipe: 'Sauté cubes of paneer with strips of bell peppers, onions, and a light soy-chilli sauce. Serve hot with soft phulkas.'
      }
    },
    {
      id: 'modern_dinner_003',
      name: 'Hearty Vegetable Soup Meal',
      mealType: 'dinner',
      difficulty: 'easy',
      prepTime: 25,
      budget: 'low',
      healthGoals: ['lose', 'maintain'],
      dietaryTags: ['vegetarian', 'healthy', 'vegan', 'low-calorie'],
      seasons: ['winter', 'monsoon'],
      ageGroups: ['all'],
      option2: {
        name: 'Hearty Vegetable Soup Meal',
        description: 'Mixed vegetable clear soup + Toasted whole wheat bread + An apple',
        items: [
          { item: 'Mixed vegetable soup', portion: '1 large bowl', price: 35 },
          { item: 'Toasted whole wheat bread', portion: '2 slices', price: 5 },
          { item: 'Apple', portion: '1 piece', price: 15 }
        ],
        totalPrice: 55,
        recipe: 'Simmer finely chopped carrots, beans, corn, and peas in a vegetable broth with a hint of black pepper and ginger. Serve with toasted bread.'
      }
    },
    {
      id: 'modern_dinner_004',
      name: 'Light Vegetable Pulao Combo',
      mealType: 'dinner',
      difficulty: 'easy',
      prepTime: 30,
      budget: 'low',
      healthGoals: ['maintain'],
      dietaryTags: ['vegetarian', 'healthy', 'gluten-free'],
      seasons: ['all'],
      ageGroups: ['all'],
      option2: {
        name: 'Light Vegetable Pulao Combo',
        description: 'Aromatic vegetable pulao + Boondi raita + Green salad',
        items: [
          { item: 'Vegetable Pulao', portion: '1 plate', price: 40 },
          { item: 'Boondi Raita', portion: '1 small bowl', price: 10 },
          { item: 'Green salad', portion: '1 small plate', price: 10 }
        ],
        totalPrice: 60,
        recipe: 'Sauté whole spices (bay leaf, cinnamon, cloves) and mixed vegetables, then cook with basmati rice until fluffy. Serve with cooling raita.'
      }
    },
    {
      id: 'modern_dinner_005',
      name: 'Steamed Idli with Sambhar',
      mealType: 'dinner',
      difficulty: 'medium',
      prepTime: 20,
      budget: 'low',
      healthGoals: ['lose', 'maintain'],
      dietaryTags: ['vegetarian', 'healthy', 'gluten-free'],
      seasons: ['all'],
      ageGroups: ['all'],
      option2: {
        name: 'Steamed Idli with Sambhar',
        description: 'Soft steamed rice cakes (Idli) + Vegetable & lentil stew (Sambhar) + Coconut chutney',
        items: [
          { item: 'Idli', portion: '4 pieces', price: 20 },
          { item: 'Sambhar', portion: '1 bowl', price: 25 },
          { item: 'Coconut chutney', portion: '2 tbsp', price: 10 }
        ],
        totalPrice: 55,
        recipe: 'Steam fermented rice-lentil batter to make idlis. Prepare sambhar by cooking lentils with vegetables like drumstick, carrots, and pumpkin.'
      }
    },
    {
      id: 'modern_dinner_006',
      name: 'Roti with Aloo Gobi & Dal',
      mealType: 'dinner',
      difficulty: 'medium',
      prepTime: 35,
      budget: 'low',
      healthGoals: ['maintain'],
      dietaryTags: ['vegetarian', 'healthy'],
      seasons: ['winter'],
      ageGroups: ['all'],
      option2: {
        name: 'Roti with Aloo Gobi & Dal',
        description: 'Homestyle aloo gobi sabzi + Thin moong dal + 2 Rotis + Salad',
        items: [
          { item: 'Aloo Gobi Sabzi', portion: '1 bowl', price: 20 },
          { item: 'Moong Dal', portion: '1 small bowl', price: 15 },
          { item: 'Roti', portion: '2 pieces', price: 10 },
          { item: 'Onion-tomato salad', portion: '1 small plate', price: 10 }
        ],
        totalPrice: 55,
        recipe: 'Cook cauliflower and potatoes in a simple onion-tomato masala. Prepare a light moong dal with a cumin-hing tempering. Serve with fresh rotis.'
      }
    },
    {
      id: 'modern_dinner_007',
      name: 'Bengali Fish Curry with Rice',
      mealType: 'dinner',
      difficulty: 'medium',
      prepTime: 30,
      budget: 'medium',
      healthGoals: ['maintain'],
      dietaryTags: ['non_vegetarian', 'pescatarian', 'healthy'],
      seasons: ['monsoon', 'winter', 'all'],
      ageGroups: ['teens', 'adults'],
      option2: {
        name: 'Bengali Fish Curry with Rice',
        description: 'Light Rohu fish curry (macher jhol) + Steamed rice + Lemon wedge',
        items: [
          { item: 'Macher Jhol (1 piece fish)', portion: '1 bowl', price: 50 },
          { item: 'Steamed Rice', portion: '1 plate', price: 15 },
          { item: 'Lemon wedge', portion: '1 piece', price: 2 }
        ],
        totalPrice: 67,
        recipe: 'Pan-fry Rohu fish lightly. Prepare a thin, soupy gravy with cumin, ginger, turmeric, and potatoes. Simmer the fish in the gravy and serve with rice.'
      }
    },
    {
      id: 'modern_dinner_008',
      name: 'Khichdi with Begun Bhaja',
      mealType: 'dinner',
      difficulty: 'easy',
      prepTime: 25,
      budget: 'low',
      healthGoals: ['maintain', 'lose'],
      dietaryTags: ['vegetarian', 'gluten-free', 'comfort_food'],
      seasons: ['monsoon', 'all'],
      ageGroups: ['all'],
      option2: {
        name: 'Khichdi with Begun Bhaja',
        description: 'Moong dal khichdi + Pan-fried eggplant slice (begun bhaja) + Plain curd',
        items: [
          { item: 'Moong Dal Khichdi', portion: '1 large bowl', price: 30 },
          { item: 'Begun Bhaja', portion: '2 slices', price: 10 },
          { item: 'Plain Curd', portion: '1 small bowl', price: 10 }
        ],
        totalPrice: 50,
        recipe: 'Pressure cook rice and moong dal together until soft with turmeric and salt. Serve with a slice of eggplant marinated in spices and pan-fried.'
      }
    },
    {
      id: 'modern_dinner_009',
      name: 'Egg Curry with Chapati',
      mealType: 'dinner',
      difficulty: 'easy',
      prepTime: 25,
      budget: 'low',
      healthGoals: ['maintain', 'gain'],
      dietaryTags: ['non_vegetarian', 'eggetarian'],
      seasons: ['all'],
      ageGroups: ['teens', 'adults'],
      option2: {
        name: 'Egg Curry with Chapati',
        description: 'Simple egg curry in an onion-tomato gravy + 2 Chapatis + Onion salad',
        items: [
          { item: 'Egg Curry (2 eggs)', portion: '1 bowl', price: 35 },
          { item: 'Chapati', portion: '2 pieces', price: 10 },
          { item: 'Onion Salad', portion: '1 small plate', price: 5 }
        ],
        totalPrice: 50,
        recipe: 'Make a basic onion-tomato gravy with ginger-garlic paste and spices. Add boiled, shelled eggs and simmer for a few minutes. Serve with hot chapatis.'
      }
    },
    {
      id: 'modern_dinner_010',
      name: 'Tofu Sabzi with Quinoa',
      mealType: 'dinner',
      difficulty: 'easy',
      prepTime: 20,
      budget: 'high',
      healthGoals: ['lose', 'maintain', 'protein-rich'],
      dietaryTags: ['vegetarian', 'healthy', 'vegan', 'gluten-free'],
      seasons: ['all'],
      ageGroups: ['adults'],
      option2: {
        name: 'Tofu Sabzi with Quinoa',
        description: 'Stir-fried tofu & peppers in Indian spices + A bowl of cooked quinoa',
        items: [
          { item: 'Tofu & Bell Pepper Sabzi', portion: '1 bowl', price: 50 },
          { item: 'Cooked Quinoa', portion: '1 bowl', price: 25 }
        ],
        totalPrice: 75,
        recipe: 'Sauté cubed tofu until golden, then stir-fry with sliced bell peppers, onions, and basic Indian masalas. Serve with fluffy, cooked quinoa.'
      }
    },{
      id: "modern_dinner_011",
      name: "Paneer Tikka Sizzler",
      mealType: "dinner",
      difficulty: "easy",
      prepTime: 20,
      budget: "high",
      healthGoals: ["maintain", "gain", "protein-rich"],
      dietaryTags: ["vegetarian", "healthy", "gluten-free"],
      seasons: ["all"],
      ageGroups: ["adults", "teens"],
      option2: {
        name: "Paneer Tikka Sizzler",
        description: "Grilled paneer tikka served on a sizzling bed of sautéed veggies + Garlic butter naan",
        items: [
          { item: "Paneer tikka & veggies", portion: "1 platter", price: 80 },
          { item: "Garlic butter naan", portion: "1 piece", price: 20 }
        ],
        totalPrice: 100,
        recipe: "Marinate paneer cubes in yogurt, tandoori masala, and lemon juice. Grill and serve on a hot sizzler plate with sautéed vegetables and garlic butter naan."
      }
    },
    {
      id: "modern_dinner_012",
      name: "Stuffed Bell Pepper Curry",
      mealType: "dinner",
      difficulty: "easy",
      prepTime: 25,
      budget: "medium",
      healthGoals: ["maintain", "lose"],
      dietaryTags: ["vegetarian", "healthy", "gluten-free"],
      seasons: ["all"],
      ageGroups: ["adults", "teens", "seniors"],
      option2: {
        name: "Stuffed Bell Pepper Curry",
        description: "Capsicum stuffed with spiced mashed potatoes, simmered in a light tomato gravy + Jeera rice",
        items: [
          { item: "Stuffed bell pepper curry", portion: "1 bowl", price: 60 },
          { item: "Jeera rice", portion: "1 bowl", price: 20 }
        ],
        totalPrice: 80,
        recipe: "Hollow bell peppers, stuff with mashed potatoes, peas, spices. Cook in tomato-onion gravy and serve with jeera rice."
      }
    },
    {
      id: "modern_dinner_013",
      name: "Malai Kofta with Herb Laccha Paratha",
      mealType: "dinner",
      difficulty: "easy",
      prepTime: 25,
      budget: "high",
      healthGoals: ["maintain", "gain"],
      dietaryTags: ["vegetarian"],
      seasons: ["winter", "monsoon"],
      ageGroups: ["adults"],
      option2: {
        name: "Malai Kofta with Herb Laccha Paratha",
        description: "Soft paneer-potato koftas in creamy cashew gravy + Flaky herb laccha paratha",
        items: [
          { item: "Malai kofta", portion: "1 bowl", price: 85 },
          { item: "Herb laccha paratha", portion: "1 piece", price: 20 }
        ],
        totalPrice: 105,
        recipe: "Make paneer-potato balls, deep fry. Simmer in cashew-cream gravy with cardamom. Serve with herb-infused laccha paratha."
      }
    },
    {
      id: "modern_dinner_014",
      name: "Stuffed Mushroom Masala",
      mealType: "dinner",
      difficulty: "easy",
      prepTime: 18,
      budget: "medium",
      healthGoals: ["maintain", "lose"],
      dietaryTags: ["vegetarian", "healthy", "gluten-free"],
      seasons: ["winter", "monsoon"],
      ageGroups: ["adults", "teens"],
      option2: {
        name: "Stuffed Mushroom Masala",
        description: "Mushroom caps stuffed with cheese and herbs in a spiced tomato gravy + Butter kulcha",
        items: [
          { item: "Stuffed mushroom masala", portion: "1 bowl", price: 70 },
          { item: "Butter kulcha", portion: "1 piece", price: 20 }
        ],
        totalPrice: 90,
        recipe: "Fill mushroom caps with grated cheese, herbs. Lightly roast, then cook in tomato gravy with garam masala. Serve with butter kulcha."
      }
    },
    {
      id: "modern_dinner_015",
      name: "Veggie Steak with Pepper Sauce",
      mealType: "dinner",
      difficulty: "easy",
      prepTime: 20,
      budget: "high",
      healthGoals: ["maintain", "gain"],
      dietaryTags: ["vegetarian", "healthy"],
      seasons: ["all"],
      ageGroups: ["adults", "teens"],
      option2: {
        name: "Veggie Steak with Pepper Sauce",
        description: "Grilled vegetable patty served with pepper sauce, mashed potatoes, and sautéed beans",
        items: [
          { item: "Veggie steak & sides", portion: "1 platter", price: 95 }
        ],
        totalPrice: 95,
        recipe: "Shape a patty from mashed vegetables, grill till golden. Serve with black pepper sauce, creamy mashed potatoes, and sautéed beans."
      }
    }
  ],
  snacks: [
    
    {
      id: 'modern_snacks_001',
      name: 'Sprouts Salad',
      mealType: 'snacks',
      difficulty: 'easy',
      prepTime: 10,
      budget: 'low',
      healthGoals: ['lose', 'maintain'],
      dietaryTags: ['vegetarian', 'healthy'],
      seasons: ['all'],
      ageGroups: ['teens', 'adults'],
      option2: {
        name: 'Mixed Sprouts Salad',
        description: 'Mixed sprouts + Vegetables + Lemon dressing + Green tea',
        items: [
          { item: 'Mixed sprouts salad', portion: '1 bowl', price: 20 },
          { item: 'Lemon dressing', portion: '1 tbsp', price: 2 },
          { item: 'Green tea', portion: '1 cup', price: 5 }
        ],
        totalPrice: 27,
        recipe: 'Mix boiled sprouts with chopped onions, tomatoes, cucumber, coriander. Add lemon juice, chaat masala, salt. Serve fresh with green tea.'
      }
    },
    {
      id: 'modern_snacks_002',
      name: 'Seasonal Fruit Bowl',
      mealType: 'snacks',
      difficulty: 'easy',
      prepTime: 5,
      budget: 'medium',
      healthGoals: ['lose', 'maintain'],
      dietaryTags: ['vegetarian', 'healthy', 'vegan', 'gluten-free'],
      seasons: ['monsoon', 'all'],
      ageGroups: ['all'],
      option2: {
        name: 'Seasonal Fruit Bowl',
        description: 'A bowl of fresh, chopped monsoon fruits like guava, papaya, and banana.',
        items: [
          { item: 'Mixed seasonal fruits', portion: '1 bowl', price: 35 }
        ],
        totalPrice: 35,
        recipe: 'Wash, peel, and chop fresh seasonal fruits like guava, papaya, and banana. Mix them in a bowl and serve immediately.'
      }
    },
    {
      id: 'modern_snacks_003',
      name: 'Roasted Makhana',
      mealType: 'snacks',
      difficulty: 'easy',
      prepTime: 10,
      budget: 'medium',
      healthGoals: ['lose', 'maintain'],
      dietaryTags: ['vegetarian', 'healthy', 'gluten-free'],
      seasons: ['all'],
      ageGroups: ['all'],
      option2: {
        name: 'Roasted Makhana (Fox Nuts)',
        description: 'Fox nuts roasted in ghee with spices + Herbal tea',
        items: [
          { item: 'Roasted Makhana', portion: '1 large bowl', price: 25 },
          { item: 'Herbal Tea', portion: '1 cup', price: 10 }
        ],
        totalPrice: 35,
        recipe: 'Heat a teaspoon of ghee in a pan, add makhana (fox nuts) and roast on low heat until crispy. Sprinkle with salt and black pepper.'
      }
    },
    {
      id: 'modern_snacks_004',
      name: 'Healthy Jhalmuri',
      mealType: 'snacks',
      difficulty: 'easy',
      prepTime: 10,
      budget: 'low',
      healthGoals: ['maintain'],
      dietaryTags: ['vegetarian', 'healthy', 'vegan', 'low-calorie'],
      seasons: ['monsoon', 'all'],
      ageGroups: ['teens', 'adults'],
      option2: {
        name: 'Healthy Jhalmuri',
        description: 'Puffed rice mix with vegetables and sprouts + Fresh lime water',
        items: [
          { item: 'Jhalmuri with veggies', portion: '1 bowl', price: 20 },
          { item: 'Fresh lime water', portion: '1 glass', price: 5 }
        ],
        totalPrice: 25,
        recipe: 'In a bowl, mix puffed rice with chopped onions, cucumber, tomatoes, and sprouts. Add a dash of mustard oil, lemon juice, and chaat masala.'
      }
    },
    {
      id: 'modern_snacks_005',
      name: 'Peanut & Jaggery Energy Bites',
      mealType: 'snacks',
      difficulty: 'easy',
      prepTime: 15,
      budget: 'low',
      healthGoals: ['maintain', 'gain', 'energy-boost'],
      dietaryTags: ['vegetarian', 'healthy', 'gluten-free'],
      seasons: ['winter', 'all'],
      ageGroups: ['all'],
      option2: {
        name: 'Peanut & Jaggery Energy Bites',
        description: 'Roasted peanuts and jaggery ladoos + A glass of milk',
        items: [
          { item: 'Peanut-Jaggery Ladoo', portion: '2 pieces', price: 20 },
          { item: 'Glass of milk', portion: '200ml', price: 10 }
        ],
        totalPrice: 30,
        recipe: 'Lightly crush roasted peanuts and mix with grated jaggery in a pan on low heat until combined. Roll into small bite-sized balls (ladoos) while warm.'
      }
    },
    {
      id: 'modern_snacks_006',
      name: 'Sweet Corn Chaat',
      mealType: 'snacks',
      difficulty: 'easy',
      prepTime: 10,
      budget: 'low',
      healthGoals: ['maintain'],
      dietaryTags: ['vegetarian', 'healthy', 'gluten-free'],
      seasons: ['monsoon', 'winter'],
      ageGroups: ['all'],
      option2: {
        name: 'Sweet Corn Chaat',
        description: 'Steamed sweet corn kernels with chaat masala + Buttermilk (Chaas)',
        items: [
          { item: 'Sweet Corn Chaat', portion: '1 bowl', price: 30 },
          { item: 'Buttermilk (Chaas)', portion: '1 glass', price: 10 }
        ],
        totalPrice: 40,
        recipe: 'Boil or steam corn kernels. In a bowl, mix the corn with chopped onions, tomatoes, a squeeze of lemon, and chaat masala.'
      }
    },
    {
      id: 'modern_snacks_007',
      name: 'Fruit & Yoghurt Parfait',
      mealType: 'snacks',
      difficulty: 'easy',
      prepTime: 5,
      budget: 'medium',
      healthGoals: ['maintain', 'lose'],
      dietaryTags: ['vegetarian', 'healthy', 'gluten-free'],
      seasons: ['all'],
      ageGroups: ['kids', 'teens', 'adults'],
      option2: {
        name: 'Fruit & Yoghurt Parfait',
        description: 'Layers of thick yoghurt, fresh fruits, and a sprinkle of muesli in a glass.',
        items: [
          { item: 'Yoghurt Parfait', portion: '1 glass', price: 45 }
        ],
        totalPrice: 45,
        recipe: 'In a glass, create layers of thick yoghurt (dahi), chopped banana or apple, and a sprinkle of muesli. Repeat layers and serve chilled.'
      }
    },
    {
      id: 'modern_snacks_008',
      name: 'Veggie Sticks with Curd Dip',
      mealType: 'snacks',
      difficulty: 'easy',
      prepTime: 10,
      budget: 'low',
      healthGoals: ['lose', 'maintain'],
      dietaryTags: ['vegetarian', 'healthy', 'low-calorie', 'gluten-free'],
      seasons: ['all'],
      ageGroups: ['all'],
      option2: {
        name: 'Veggie Sticks with Curd Dip',
        description: 'Fresh cucumber and carrot sticks served with a seasoned yoghurt dip.',
        items: [
          { item: 'Cucumber & Carrot sticks', portion: '1 plate', price: 15 },
          { item: 'Seasoned Curd Dip', portion: '1 small bowl', price: 10 }
        ],
        totalPrice: 25,
        recipe: 'Cut cucumber and carrots into long sticks. For the dip, whisk thick curd with salt, cumin powder, and chopped mint.'
      }
    },
    {
      id: 'modern_snacks_009',
      name: 'Kala Chana Chaat',
      mealType: 'snacks',
      difficulty: 'easy',
      prepTime: 10,
      budget: 'low',
      healthGoals: ['lose', 'maintain', 'protein-rich'],
      dietaryTags: ['vegetarian', 'healthy', 'vegan', 'gluten-free'],
      seasons: ['all'],
      ageGroups: ['teens', 'adults'],
      option2: {
        name: 'Kala Chana Chaat (Black Chickpea Salad)',
        description: 'Boiled black chickpeas tossed with spices and fresh vegetables.',
        items: [
          { item: 'Kala Chana Chaat', portion: '1 bowl', price: 25 }
        ],
        totalPrice: 25,
        recipe: 'Toss boiled black chickpeas (kala chana) with finely chopped onion, tomato, coriander, green chilli, lemon juice, and chaat masala.'
      }
    },
    {
      id: 'modern_snacks_010',
      name: 'Golden Turmeric Milk',
      mealType: 'snacks',
      difficulty: 'easy',
      prepTime: 5,
      budget: 'low',
      healthGoals: ['maintain', 'immunity-boost'],
      dietaryTags: ['vegetarian', 'healthy', 'gluten-free', 'beverage'],
      seasons: ['winter', 'monsoon'],
      ageGroups: ['all'],
      option2: {
        name: 'Golden Turmeric Milk (Haldi Doodh)',
        description: 'Warm milk with turmeric and a hint of black pepper, perfect for a soothing late-night snack.',
        items: [
          { item: 'Turmeric Milk', portion: '1 glass', price: 15 }
        ],
        totalPrice: 15,
        recipe: 'Warm a glass of milk, stir in a teaspoon of turmeric powder, a pinch of black pepper, and an optional sweetener like honey or jaggery.'
      }
    },
    {
      id: 'modern_snacks_011',
      name: 'Classic Banana Smoothie',
      mealType: 'snacks',
      difficulty: 'easy',
      prepTime: 5,
      budget: 'very_low',
      healthGoals: ['gain', 'maintain', 'energy_boost'],
      dietaryTags: ['vegetarian', 'healthy', 'gluten-free', 'quick'],
      seasons: ['all'],
      ageGroups: ['all'],
      option2: {
        name: 'Simple Banana Smoothie',
        description: 'A creamy and filling smoothie made with ripe bananas and milk.',
        items: [
          { item: 'Banana', portion: '1 large', price: 7 },
          { item: 'Milk', portion: '1 cup', price: 10 },
          { item: 'Sugar/Honey (optional)', portion: '1 tsp', price: 3 }
        ],
        totalPrice: 20,
        recipe: 'Peel and chop a ripe banana. Add it to a blender with cold milk and a teaspoon of sugar or honey (optional). Blend until smooth and creamy. Serve immediately.'
      }
    },
    {
      id: 'modern_snacks_012',
      name: 'Simple Masala Maggi',
      mealType: 'snacks',
      difficulty: 'easy',
      prepTime: 5,
      budget: 'very_low',
      healthGoals: ['maintain'],
      dietaryTags: ['vegetarian', 'quick_meal', 'comfort_food'],
      seasons: ['all'],
      ageGroups: ['all'],
      option2: {
        name: 'Soupy Masala Noodles',
        description: 'The classic 2-minute instant noodles, prepared with extra water for a soupy consistency.',
        items: [
          { item: 'Instant Noodles Pack', portion: '1 single pack', price: 15 }
        ],
        totalPrice: 15,
        recipe: 'Boil one and a half cups of water in a pan. Break the noodle cake into pieces and add to the boiling water along with the tastemaker. Cook for 2-3 minutes, stirring occasionally. Serve hot as a soupy snack.'
      }
    },
    {
      id: 'modern_snacks_013',
      name: 'Protein Sprouts Chaat',
      mealType: 'snacks',
      difficulty: 'easy',
      prepTime: 10,
      budget: 'very_low',
      healthGoals: ['lose', 'maintain', 'high_protein'],
      dietaryTags: ['vegetarian', 'vegan', 'healthy', 'raw', 'gluten-free'],
      seasons: ['all'],
      ageGroups: ['teens', 'adults'],
      option2: {
        name: 'Moong Sprouts Chaat',
        description: 'A powerhouse of nutrition, this chaat is made with raw sprouts, veggies, and spices.',
        items: [
          { item: 'Sprouted Moong', portion: '1 bowl', price: 15 },
          { item: 'Veggies & Spices', portion: 'for topping', price: 10 }
        ],
        totalPrice: 25,
        recipe: 'In a bowl, combine 1 cup of moong bean sprouts, finely chopped onion, tomato, and green chili. Add a squeeze of lemon juice, a pinch of black salt (bitnoon), and chaat masala. Mix well.'
      }
    },
    {
      id: 'modern_snacks_014',
      name: 'Seasonal Mango Lassi',
      mealType: 'snacks',
      difficulty: 'easy',
      prepTime: 5,
      budget: 'low',
      healthGoals: ['maintain', 'cooling'],
      dietaryTags: ['vegetarian', 'healthy', 'gluten-free', 'probiotic'],
      seasons: ['summer'],
      ageGroups: ['all'],
      option2: {
        name: 'Aam er Lassi (Mango Lassi)',
        description: 'A refreshing and creamy yogurt-based smoothie with sweet seasonal mangoes.',
        items: [
          { item: 'Mango', portion: '1 small', price: 15 },
          { item: 'Yogurt (Dahi)', portion: '1/2 cup', price: 10 }
        ],
        totalPrice: 25,
        recipe: 'Blend the pulp of one ripe mango with half a cup of plain yogurt and a little sugar or honey to taste. Add a splash of cold water or a few ice cubes to reach desired consistency. Blend until smooth.'
      }
    },
    {
      id: 'modern_snacks_015',
      name: 'Boiled Peanut Chaat',
      mealType: 'snacks',
      difficulty: 'easy',
      prepTime: 10,
      budget: 'low',
      healthGoals: ['maintain', 'high_protein'],
      dietaryTags: ['vegetarian', 'vegan', 'healthy', 'gluten-free'],
      seasons: ['all'],
      ageGroups: ['all'],
      option2: {
        name: 'Sheddho Badam Makha',
        description: 'A simple, savoury, and protein-rich snack made with boiled peanuts and fresh toppings.',
        items: [
          { item: 'Boiled Peanuts', portion: '1 cup', price: 20 },
          { item: 'Veggies & Spices', portion: 'for topping', price: 5 }
        ],
        totalPrice: 25,
        recipe: 'Pressure cook raw peanuts with salt for 15-20 minutes until soft. Drain the water. In a bowl, mix the boiled peanuts with chopped onion, green chilies, and a squeeze of lemon juice.'
      }
    },
    {
      id: 'modern_snacks_016',
      name: 'Sattu Protein Shake',
      mealType: 'snacks',
      difficulty: 'easy',
      prepTime: 2,
      budget: 'very_low',
      healthGoals: ['high_protein', 'lose', 'cooling', 'energy_boost'],
      dietaryTags: ['vegetarian', 'vegan', 'healthy', 'no-cook'],
      seasons: ['summer'],
      ageGroups: ['adults'],
      option2: {
        name: 'Namkeen Sattu Sharbat',
        description: 'A traditional and incredibly healthy "poor man\'s protein shake" made from roasted gram flour.',
        items: [
          { item: 'Sattu Drink', portion: '1 large glass', price: 20 }
        ],
        totalPrice: 20,
        recipe: 'In a glass of cold water, mix 2-3 tablespoons of sattu flour. Stir vigorously to remove lumps. Add salt, roasted cumin powder, and a generous squeeze of lemon juice. Mix well and drink immediately.'
      }
    }
  ]
};

console.log('✅ Option 2 meal templates loaded successfully');
console.log(`📊 Total templates: ${Object.keys(option2MealTemplates).length} regions`);

module.exports = option2MealTemplates;
