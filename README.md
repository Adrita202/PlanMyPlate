# PlanMyPlate

AI-assisted Indian-context meal planning app with budget-aware, region-aware templates and nutrition validation.

## Features
- Lightweight template-based AI meal selection (Gemini/Groq with safe fallbacks)
- Dual options per meal: Option 1 (traditional/regional), Option 2 (modern healthy)
- Unified nutrition lookup (USDA → Indian CSV/Excel), with safety validation
- PostgreSQL via Sequelize; simple SPA frontend (vanilla JS)

## Quick Start
1) Copy env.example → .env and set values (DB, JWT, API keys).
2) Start PostgreSQL and create the database from .env (DB_NAME).
3) Install and run:
   - npm install
   - npm run dev
4) Open http://localhost:5000 (frontend served from `public/`).

Optional:
- RESET_DB=true with NODE_ENV=development to recreate tables.

## Environment
- DB_NAME, DB_USER, DB_PASSWORD, DB_HOST, DB_PORT
- JWT_SECRET
- GEMINI_API_KEY, GROQ_API_KEY, OPENAI_API_KEY, ANTHROPIC_API_KEY (optional)
- USDA_API_KEY (recommended for nutrition)
- PORT (default 5000), NODE_ENV, CLIENT_URL

## API
Base: /api

- GET /api/health → { status: 'OK' }
- Users:
  - GET /api/users
  - GET /api/users/:id
  - POST /api/users  (name, age, weight, state, healthGoal, budget, favorites?, dislikes?)
  - PUT /api/users/:id
  - DELETE /api/users/:id
- Meals:
  - GET /api/meals?mealType=&cuisineType=&tier=&limit=
  - GET /api/meals/:id
  - GET /api/meals/suggestions/:userId?mealType=breakfast
  - POST /api/meals                      (create meal)
  - POST /api/meals/generate             (form payload from frontend)
    - Required: name, age, weight, state, healthGoal, dietType, budget
    - Optional: favorites, dislikes
    - Returns: { mealPlan: { breakfast/lunch/dinner/snacks: { basic, premium } }, totalNutrition, nutritionSafety }

Import `postman-collection.json` for examples.

## Architecture
- server.js: Express app, CORS/Helmet, rate limits, route mounts
- config/database.js: Sequelize (PostgreSQL), sync/init
- models/: `User`, `Meal`
- routes/: `users.js`, `meals.js`
- services/:
  - templateAIService.js: hybrid selection + nutrition enhancement
  - option2AIService.js: modern healthy meals
  - nutritionServiceManager.js: USDA + CSV
  - csvNutritionService.js, usdaNutritionService.js
  - nutritionValidationService.js: safety guardrails
  - circuitBreaker.js, aiServiceManager.js (extensible AI orchestration)
- public/: SPA (index.html, script.js, styles.css)
- data/: meal templates and nutrition datasets

## Notes
- Frontend calls POST /api/meals/generate with form values.
- Nutrition safety layer auto-corrects implausible data before responses.
- CORS respects CLIENT_URL if set.

## License
MIT


