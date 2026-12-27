# The Detective
Story-driven mystery game. React + Vite + React Router + Lucide. Frontend only; progress in LocalStorage.

    npm install
    npm run dev      # http://localhost:5173
    npm run build

Add a level: append an object to `src/data/cases.js` (storyScenes, suspects, correctSuspectId, solutionExplanation, clueReview, wrongReasons). It appears automatically and unlocks after the previous case is solved.
