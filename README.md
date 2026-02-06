# Harvard Bike Benefit Eligibility Checker

A web-based tool for Harvard employees to determine if their bike-related purchases are eligible for reimbursement.

## 🚀 Deployment Instructions (Netlify)

1. **Upload to GitHub**: Create a new GitHub repository and upload all files in this project.
2. **Connect to Netlify**: 
   - Log in to [Netlify](https://www.netlify.com/).
   - Click **"Add new site"** > **"Import an existing project"**.
   - Select your GitHub repository.
3. **Add API Key**:
   - In Netlify, go to **Site Configuration** > **Environment Variables**.
   - Add a new variable:
     - **Key**: `API_KEY`
     - **Value**: (Your Google Gemini API Key)
4. **Deploy**: Netlify will automatically build and host your site.

## 🛠 Project Structure

- `index.html` & `index.tsx`: Entry points.
- `App.tsx`: Main application logic and layout.
- `components/`: UI pieces (Header, Results).
- `services/`: AI logic (Gemini API integration).
- `constants.ts`: Harvard's program parameters and AI instructions.
- `types.ts`: TypeScript definitions.
