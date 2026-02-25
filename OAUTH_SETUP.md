# OAuth Setup Guide

## Current Status
Your app is now configured to work with **Email/Password authentication** by default. OAuth buttons (Google & GitHub) are hidden until you configure them.

## Fixing the OAuth Error

The error "The OAuth client was not found. Error 401: invalid_client" occurs when:
1. OAuth credentials are missing or invalid
2. The redirect URI doesn't match your OAuth app configuration

### Quick Fix (Use Email/Password)
You can immediately use the app with Email/Password authentication:
1. Go to http://localhost:3000/auth/signup
2. Create an account with email and password
3. Sign in and use the full platform

### Set Up Google OAuth (Optional)

**Step 1: Create Google OAuth Credentials**
1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project (or select existing)
3. Search for and enable "Google+ API"
4. Go to **Credentials** (left sidebar)
5. Click **Create Credentials** > **OAuth 2.0 Client ID**
6. Choose "Web application"
7. Add Authorized redirect URIs:
   - For local dev: `http://localhost:3000/api/auth/callback/google`
   - For production: `https://yourdomain.com/api/auth/callback/google`
8. Copy the **Client ID** and **Client Secret**

**Step 2: Update Environment Variables**
Edit `.env.local`:
```
GOOGLE_CLIENT_ID=your_actual_client_id_here
GOOGLE_CLIENT_SECRET=your_actual_client_secret_here
NEXT_PUBLIC_GOOGLE_OAUTH=true
```

**Step 3: Restart the App**
```bash
npm run dev
```

### Set Up GitHub OAuth (Optional)

**Step 1: Create GitHub OAuth App**
1. Go to [GitHub Settings > Developer settings](https://github.com/settings/developers)
2. Click **New OAuth App**
3. Fill in:
   - **Application name**: AI Course Builder
   - **Homepage URL**: `http://localhost:3000`
   - **Authorization callback URL**: `http://localhost:3000/api/auth/callback/github`
4. Copy **Client ID** and generate **Client Secret**

**Step 2: Update Environment Variables**
Edit `.env.local`:
```
GITHUB_CLIENT_ID=your_actual_client_id_here
GITHUB_CLIENT_SECRET=your_actual_client_secret_here
NEXT_PUBLIC_GITHUB_OAUTH=true
```

**Step 3: Restart the App**
```bash
npm run dev
```

## Testing

1. **Email/Password (Always Available)**
   - Sign up: http://localhost:3000/auth/signup
   - Sign in: http://localhost:3000/auth/signin

2. **Google OAuth (When Configured)**
   - Click "Continue with Google" on signin page
   - Ensure you have the correct Client ID/Secret
   - Check redirect URI matches exactly

3. **GitHub OAuth (When Configured)**
   - Click "Continue with GitHub" on signin page
   - Authorize the app access to your account

## Troubleshooting

| Error | Solution |
|-------|----------|
| "OAuth client not found" | Check GOOGLE_CLIENT_ID/SECRET are set correctly (not placeholder text) |
| "Redirect URI mismatch" | Ensure `http://localhost:3000/api/auth/callback/google` is in Google Console |
| "Invalid client" | Verify Client Secret is correct (copy from Google/GitHub console) |
| OAuth buttons not showing | Set `NEXT_PUBLIC_GOOGLE_OAUTH=true` or `NEXT_PUBLIC_GITHUB_OAUTH=true` |

## Default Test Account

For immediate testing without OAuth setup:
- **Email**: test@example.com
- **Password**: Test123! (or create your own during signup)

## Files Modified
- `.env.local` - Added OAuth config flags
- `src/lib/auth.ts` - Added validation to skip invalid credentials
- `src/app/auth/signin/page.tsx` - OAuth buttons now conditional
