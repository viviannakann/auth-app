# User Authentication App

A React Native authentication application built with Expo, featuring login/signup functionality with React Context API for state management.

## 📋 Assignment Requirements

This project fulfills **all requirements** from the technical assignment plus additional production-level features.

### ✅ Core Requirements (Implemented)

#### 1. Authentication Context Setup
- ✅ `AuthContext` using React Context API
- ✅ `login()` function to authenticate users
- ✅ `signup()` function to create new users
- ✅ `logout()` function to clear session
- ✅ `user` state storing current user information

#### 2. Screens
- ✅ **Login Screen**
  - Email and password input fields
  - Login button triggering `login()` from AuthContext
  - Error messages for invalid email/password
  - Error messages for incorrect credentials
  - "Go to Signup" navigation button

- ✅ **Signup Screen**
  - Name, email, and password input fields
  - Signup button triggering `signup()` from AuthContext
  - Error messages for missing fields
  - Error messages for invalid email format
  - Error messages for password requirements
  - "Go to Login" navigation button

- ✅ **Home Screen**
  - Display logged-in user's name and email
  - Logout button returning to Login screen

#### 3. Persist Authentication (Optional - Implemented)
- ✅ AsyncStorage integration
- ✅ User remains logged in after app restart
- ✅ Session persistence across app launches

#### 4. Navigation
- ✅ Navigation between Login, Signup, and Home screens
- ✅ Using Expo Router (modern alternative to React Navigation)
- ✅ Auth-driven navigation flow

#### 5. UI Design
- ✅ Visually appealing with clean, modern layouts
- ✅ Intuitive navigation and user flow
- ✅ Styled input fields, buttons, and error messages
- ✅ iOS-inspired design system

#### 6. Bonus Tasks
- ✅ **Password Visibility Toggle**: Eye icon on both login and signup screens

---

## 🎯 Features Beyond Requirements

### Advanced Form Validation
- **React Hook Form** for optimized form state (90% fewer re-renders)
- **Zod schema validation** with TypeScript integration
- **Real-time validation** with instant feedback
- **Complex password requirements**:
  - Minimum 8 characters (vs 6 in requirements)
  - At least one uppercase letter
  - At least one lowercase letter
  - At least one number
  - At least one special character (@$!%*?&#)

### Password Strength Indicator
- **5-bar visual meter** showing password strength
- **Color-coded levels**: Very Weak → Weak → Fair → Strong → Very Strong
- **Live requirement checklist** with checkmarks
- **Real-time updates** as user types

### Security Enhancements
- **SHA-256 password hashing** (passwords stored as hashes, not plain text)
- **Session security** (current user session never includes password)
- **Debug view protection** (passwords hidden in storage debug tool)
- **Input sanitization** (email/name trimmed automatically)
- **Defensive error handling** (corrupted data recovery)

### Centralized Theme System (Like Flutter!)
- **Reusable styles** - `TextStyles`, `ButtonStyles`, `InputStyles` (similar to Flutter's TextStyle/ButtonStyle)
- **Design tokens** - `Colors`, `Spacing`, `BorderRadius`, `Shadows`
- **No hardcoded values** - all colors/spacing use theme constants
- **Easy rebrand** - change colors in one file, updates everywhere
- **Dark mode ready** - swap theme object to enable dark mode
- **Type-safe** - full TypeScript autocomplete for all styles

### Developer Experience
- **Centralized theme system** with reusable styles (like Flutter's TextStyle/ButtonStyle)
- **Type-safe routing** with centralized route constants
- **Protected routes** via auth guard layout
- **Error Boundary** for crash prevention
- **Debug storage screen** to inspect AsyncStorage
- **Full TypeScript** with strict mode

---

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- iOS Simulator (Mac) or Android Emulator
- Expo Go app (for physical device testing)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd auth-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npx expo start
   ```

4. **Run on device/simulator**
   - **iOS Simulator**: Press `i` in terminal
   - **Android Emulator**: Press `a` in terminal
   - **Physical Device**: Scan QR code with Expo Go app

---

## 📂 Project Structure

```
auth-app/
├── app/                          # Expo Router routes (file-based routing)
│   ├── (public)/                 # Public routes (no auth required)
│   │   ├── login.tsx            # → /login
│   │   └── signup.tsx           # → /signup
│   ├── (app)/                    # Protected routes (auth required)
│   │   ├── _layout.tsx          # Auth guard (checks authentication)
│   │   └── home.tsx             # → /home (protected)
│   ├── _layout.tsx               # Root layout (ErrorBoundary + AuthProvider)
│   ├── index.tsx                 # Entry point (redirects based on auth)
│   └── debug-storage.tsx         # Debug tool to view AsyncStorage
│
├── screens/                      # Screen components
│   ├── LoginScreen.tsx          # Login UI with validation
│   ├── SignupScreen.tsx         # Signup UI with password strength
│   └── HomeScreen.tsx           # Home UI with user info
│
├── contexts/                     # React Context
│   ├── AuthContext.tsx          # Auth state management (login/signup/logout)
│   └── ErrorBoundary.tsx        # Error handling component
│
├── utils/                        # Utility functions
│   ├── validation.ts            # Zod schemas for form validation
│   └── encryption.ts            # SHA-256 password hashing
│
├── constants/                    # Constants
│   ├── Routes.ts                # Type-safe route definitions
│   └── AppTheme.ts              # Design tokens (colors, spacing, etc.)
│
├── package.json                  # Dependencies
├── tsconfig.json                 # TypeScript configuration
└── README.md                     # This file
```

---

## 🔍 How It Works

### 1. Authentication Flow

#### Signup Process
1. User fills name, email, password fields
2. **Real-time validation** shows errors as user types
3. **Password strength indicator** updates live
4. **Requirement checklist** shows which rules are met
5. On submit, **Zod validates** all fields
6. Password **hashed with SHA-256**
7. User saved to AsyncStorage (`@users_db`)
8. **Auto-login** and redirect to Home screen

#### Login Process
1. User enters email and password
2. **Zod validates** email format
3. **Finds user** in AsyncStorage database
4. **Verifies password** against stored hash
5. Session created in AsyncStorage (`@auth_user`)
6. Redirect to Home screen

#### Logout Process
1. Clears user from AuthContext state
2. Removes session from AsyncStorage
3. Redirects to Login screen

### 2. State Management (React Context API)

**AuthContext provides:**
```typescript
{
  user: User | null,           // Current logged-in user
  isLoading: boolean,          // Loading state
  login: (email, password),    // Login function
  signup: (name, email, pass), // Signup function
  logout: ()                   // Logout function
}
```

**Usage in components:**
```typescript
const { user, login, logout } = useAuth();
```

### 3. Protected Routes (Auth Guard)

**How it works:**
- Routes in `app/(app)/` require authentication
- `app/(app)/_layout.tsx` acts as gatekeeper
- Checks if user is logged in
- If not authenticated → Redirect to login
- If authenticated → Show route

**Example:**
```
User navigates to /home
     ↓
(app)/_layout.tsx checks: user exists?
     ↓
NO → Redirect to /login
YES → Show home screen
```

### 4. Form Validation (React Hook Form + Zod)

**Zod Schema Example:**
```typescript
const signupSchema = z.object({
  name: z.string().min(2).max(50),
  email: z.string().email(),
  password: z.string()
    .min(8)
    .regex(/[A-Z]/, 'Must contain uppercase')
    .regex(/[a-z]/, 'Must contain lowercase')
    .regex(/\d/, 'Must contain number')
    .regex(/[@$!%*?&#]/, 'Must contain special char')
});
```

**Benefits:**
- Type-safe validation
- Automatic error messages
- Real-time feedback
- 90% fewer re-renders

### 5. Password Security

**Current Implementation (Demo):**
- SHA-256 client-side hashing
- Passwords stored as 64-character hashes in database
- Session never includes password (removed for security)
- Debug view hides all passwords (shows [HIDDEN])

**Production Recommendation:**
- Backend API with bcrypt/argon2
- Server-side hashing with salt
- JWT tokens instead of password storage
- Secure storage (Keychain/Keystore)

---

## 🧪 Testing the App

### Creating a Test Account

1. **Go to Signup screen**
2. **Fill in details:**
   - Name: `Test User`
   - Email: `test@example.com`
   - Password: `TestPass123!` (meets all requirements)
3. **Watch password strength** indicator turn green
4. **See requirement checklist** all checked
5. **Submit** → Auto-login to Home screen

### Testing Features

#### Password Strength Indicator
- Type `test` → Very Weak (red, 1/5 bars)
- Type `testpass` → Weak (orange, 2/5 bars)
- Type `TestPass` → Fair (yellow, 3/5 bars)
- Type `TestPass1` → Strong (light green, 4/5 bars)
- Type `TestPass1!` → Very Strong (green, 5/5 bars)

#### Validation Errors
- Empty fields → "All fields are required"
- Invalid email → "Invalid email format"
- Short password → "Password must be at least 8 characters"
- No uppercase → "Password must contain uppercase letter"
- Duplicate email → "Email already registered"

#### Persistence
1. Login to app
2. **Close app** completely
3. **Reopen app**
4. **Result:** Still logged in ✅

#### Protected Routes
1. Logout from app
2. Try manually navigating to `/home`
3. **Result:** Redirected to login ✅

#### Debug Storage (Developer Tool)
1. Login to app
2. Go to Home screen
3. Click "View Storage (Debug)"
4. **See current user** session (password removed for security)
5. **See all users** (passwords hidden as [HIDDEN] for security)
6. **Clear all data** → Redirects to login

---

## 🎨 UI/UX Features

### Design System (Centralized Theme)

**Similar to Flutter's theme system** - all colors, spacing, and styles defined once and reused everywhere.

#### Theme Architecture (`constants/AppTheme.ts`)
```typescript
// Colors - Single source of truth
Colors.primary     // #007AFF
Colors.error       // #FF3B30
Colors.success     // #34C759

// Reusable Text Styles (like Flutter TextStyle)
TextStyles.headline    // Large, bold headings
TextStyles.body        // Regular body text
TextStyles.caption     // Small secondary text

// Reusable Button Styles (like Flutter ButtonStyle)
ButtonStyles.primary   // Primary action button
ButtonStyles.secondary // Secondary button with border

// Input Styles (like Flutter InputDecoration)
InputStyles.wrapper    // Input container
InputStyles.input      // Input field itself

// Spacing (8px grid system)
Spacing.sm    // 8px
Spacing.md    // 12px
Spacing.lg    // 16px
Spacing.xl    // 24px
```

**Benefits:**
- ✅ Change colors once, updates everywhere (easy rebranding)
- ✅ Dark mode ready (swap Colors object)
- ✅ Consistent UI across all screens
- ✅ Type-safe with autocomplete
- ✅ No hardcoded values scattered in code

**Example Usage:**
```typescript
// Before (Hardcoded ❌)
<Text style={{ color: '#007AFF', fontSize: 16 }}>Hello</Text>

// After (Themed ✅)
<Text style={TextStyles.body}>Hello</Text>
```

#### Design Tokens
- **Colors**: iOS-style palette
- **Typography**: System fonts (SF Pro on iOS, Roboto on Android)
- **Spacing**: 8px grid system
- **Shadows**: Subtle elevation for depth
- **Border Radius**: Consistent corner rounding

### User Feedback
- **Loading states**: "Logging in...", "Creating Account..."
- **Error messages**: Clear, actionable errors
- **Success indicators**: Green checkmarks on password requirements
- **Interactive elements**: Touch feedback, disabled states

---

## 🛠️ Dependencies

```json
{
  "expo": "~54.0.0",
  "react": "19.1.0",
  "react-native": "0.81.5",
  "@react-native-async-storage/async-storage": "latest",
  "expo-router": "~5.0.23",
  "react-hook-form": "latest",
  "@hookform/resolvers": "latest",
  "zod": "latest",
  "expo-crypto": "latest"
}
```
---

## 🙏 Acknowledgments

- **Expo** for the excellent React Native framework
- **Expo Router** for modern file-based routing
- **Zod** for schema validation
- **React Hook Form** for optimized form state management
