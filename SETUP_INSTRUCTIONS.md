# TourSafe - Setup Instructions for VS Code

This guide will help you run the TourSafe project locally in VS Code.

## Prerequisites

Before you begin, make sure you have the following installed on your computer:

1. **Node.js** (version 18 or higher)
   - Download from: https://nodejs.org/
   - Check version: `node --version`

2. **npm** or **pnpm** (comes with Node.js)
   - Check version: `npm --version` or `pnpm --version`

3. **VS Code** (Visual Studio Code)
   - Download from: https://code.visualstudio.com/

## Step 1: Download the Project

1. Click the **three dots** (⋯) in the top right of the v0 Code Project view
2. Select **"Download ZIP"**
3. Extract the ZIP file to a folder on your computer
4. Or use the **shadcn CLI command** shown in v0 to set up the project

## Step 2: Open Project in VS Code

1. Open **VS Code**
2. Go to **File > Open Folder**
3. Select the extracted TourSafe folder
4. Click **"Select Folder"**

## Step 3: Install Dependencies

1. Open the **Terminal** in VS Code:
   - Menu: **Terminal > New Terminal**
   - Or press: **Ctrl + `** (Windows/Linux) or **Cmd + `** (Mac)

2. Run the following command to install all required packages:

```bash
npm install
```

Or if you prefer pnpm:

```bash
pnpm install
```

This will download and install all the necessary dependencies for the project.

## Step 4: Set Up Environment Variables

The project uses Supabase for authentication and database. Environment variables are automatically provided in v0, but for local development:

1. Create a `.env.local` file in the root of your project
2. Add the following variables (replace with your actual values):

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Database Configuration (Neon)
DATABASE_URL=your_neon_database_url

# Optional: For development redirects
NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL=http://localhost:3000
```

**Note:** If you deployed this from v0, your environment variables are already set in Vercel. You can copy them from your Vercel project settings.

## Step 5: Set Up the Database

1. Make sure you have access to your Supabase or Neon database
2. Run the SQL migration scripts in order:
   - `scripts/001_create_tables.sql`
   - `scripts/002_seed_data.sql`
   - `scripts/003_create_profiles.sql`
   - `scripts/004_enable_rls_existing_tables.sql`

You can run these scripts:
- In the Supabase SQL Editor (https://app.supabase.com)
- Or using the database connection tool of your choice

## Step 6: Run the Development Server

1. In the VS Code terminal, run:

```bash
npm run dev
```

Or with pnpm:

```bash
pnpm dev
```

2. Wait for the server to start. You should see:

```
✓ Ready in 2.5s
○ Local: http://localhost:3000
```

## Step 7: Open the Application

1. Open your web browser
2. Go to: **http://localhost:3000**
3. You should see the TourSafe homepage!

## Common Issues and Solutions

### Issue: Port 3000 is already in use

**Solution:** Either:
- Close the other application using port 3000
- Or run on a different port: `npm run dev -- -p 3001`

### Issue: Module not found errors

**Solution:** 
- Delete `node_modules` folder and `package-lock.json`
- Run `npm install` again

### Issue: Supabase authentication not working

**Solution:**
- Check that your `.env.local` file has the correct Supabase credentials
- Make sure the database scripts have been run
- Restart the development server after adding environment variables

### Issue: Database connection errors

**Solution:**
- Verify your `DATABASE_URL` is correct
- Check that your database is running
- Make sure all migration scripts have been executed

## VS Code Extensions (Recommended)

Install these extensions for a better development experience:

1. **ES7+ React/Redux/React-Native snippets** - Code snippets
2. **Tailwind CSS IntelliSense** - Tailwind autocomplete
3. **Prettier - Code formatter** - Code formatting
4. **ESLint** - JavaScript linting

## Project Structure

```
toursafe/
├── app/                  # Next.js app directory (pages and routes)
│   ├── auth/            # Authentication pages (login, register)
│   ├── profile/         # User profile page
│   ├── scam-map/        # Scam map feature
│   ├── emergency/       # SOS emergency feature
│   ├── fare-calculator/ # Cab fare calculator
│   └── ...              # Other feature pages
├── components/          # Reusable React components
│   ├── ui/             # UI components (button, card, etc.)
│   └── navigation.tsx  # Main navigation component
├── lib/                # Utility functions and configurations
│   ├── supabase/       # Supabase client setup
│   └── db.ts           # Database utilities
├── scripts/            # SQL migration scripts
├── public/             # Static assets (images, fonts)
└── package.json        # Project dependencies
```

## Next Steps

1. **Explore the Features:**
   - Visit http://localhost:3000/scam-map for the scam map
   - Try http://localhost:3000/emergency for SOS features
   - Check out http://localhost:3000/fare-calculator

2. **Create an Account:**
   - Register at http://localhost:3000/auth/register
   - Verify your email (check console if email isn't configured)
   - Login and explore authenticated features

3. **Start Developing:**
   - Edit files in the `app/` folder to modify pages
   - Update components in `components/` folder
   - Changes will hot-reload automatically

## Need Help?

- Check the `DATABASE_SETUP.md` file for database setup details
- Check the `AUTHENTICATION_SETUP.md` file for auth configuration
- Review Next.js documentation: https://nextjs.org/docs
- Review Supabase documentation: https://supabase.com/docs

Happy coding! 🚀
