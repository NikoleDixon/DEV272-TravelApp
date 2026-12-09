# Roovia ✈️
 
**Discover. Save. Explore.**
 
Roovia is a travel app that helps people discover new destinations, save places they would like to visit, and organize their travel ideas into personalized trip plans. Users can explore destinations, search by name, filter places by category, and save destinations to their bucket list. Signed-in users can create trips, add destinations to them, and edit them later. The app is designed to make it easier for travelers to keep track of places they want to visit and organize them into trips.
 
**Who it is for:** Roovia is for travel enthusiasts, dreamers, and planners who collect destination ideas from many places and want one app to browse them, save the ones they like, and turn them into trip plans.
 
## Screenshots
 
### Explore and save
 
| Explore | Destination details | Bucket list |
| --- | --- | --- |
| ![Explore screen](docs/screenshots/explore.png) | ![Destination details screen](docs/screenshots/destination-details.png) | ![Bucket list screen](docs/screenshots/bucket-list.png) |
 
### Plan trips
 
| Plan | Create trip | Create trip with errors |
| --- | --- | --- |
| ![Plan screen](docs/screenshots/plan.png) | ![Create trip screen](docs/screenshots/create-trip.png) | ![Create trip screen showing form errors](docs/screenshots/create-trip-errors.png) |
 
| Edit trip | Edit trip with errors |
| --- | --- |
| ![Edit trip screen](docs/screenshots/edit-trip.png) | ![Edit trip screen showing form errors](docs/screenshots/edit-trip-errors.png) |
 
### Profile
 
| Signed out | Signed in | Signed in (dark mode) |
| --- | --- | --- |
| ![Profile screen when signed out](docs/screenshots/signed-out-profile.png) | ![Profile screen when signed in](docs/screenshots/signed-in-profile.png) | ![Profile screen when signed in, dark mode](docs/screenshots/signed-in-profile-dark.png) |
 
## Demo Video
 
[Watch the Roovia demo video](docs/Roovia%20-%20Travel%20App.mp4)
 
## Final Presentation
 
[Roovia Final Presentation (PDF)](docs/Roovia_Final_Presentation.pdf)
 
## Team Members
 
| **Team Member** | **GitHub Username** | **Primary Role** | **Secondary Roles** |
| --- | --- | --- | --- |
| Nikole Dixon | NikoleDixon | Project Management / Scrum Master | DevOps and QA |
| Jaqueline Navarro | JaquelineNavarro | Front-End Development | UI Design and QA |
| Lizbeth Garcia | izbethgarcia | Back-End Development | Front-End Development |
 
### Contributions
 
- **Nikole Dixon:** Bucket List Tab, Profile Tab, Sign-in, Sign-up, Testing, Pull-to refresh, Logo, Heading, Avatars, & Scrum
- **Jaqueline Navarro:** Theme, Wireframes, Destination details, Plan Tab, Trip create and edit, & Trip details
- **Lizbeth Garcia:** Explore Tab, Categories, Supabase, Types, Storage, Schema, Data, Images, & Errors

## Screens
 
| Screen | What it does | Route type | File | Wireframes |
| --- | --- | --- | --- | --- |
| Explore | List of destinations, search, filter by category, save to bucket list | Tab | `src/app/(tabs)/index.tsx` | 1, 9, 12 |
| Destination details | Shows more information about one destination and lets you save it | Dynamic | `src/app/destination/[id].tsx` | 2 |
| Bucket list | Shows saved destinations, with a category filter | Tab | `src/app/(tabs)/bucketList.tsx` | 3, 4 |
| Plan | Shows your trips with a button to add a new trip | Tab | `src/app/(tabs)/plan.tsx` | 5 |
| Create trip | Form to make a new trip, saves to Plan tab | Stack | `src/app/trip/new.tsx` | 6, 7 |
| Trip details | Shows the dates, destinations and notes of one trip | Dynamic | `src/app/trip/[id].tsx` | 8 |
| Edit trip | Form to change a saved trip's name, dates, destinations and notes | Stack | `src/app/trip/edit.tsx` | 6, 7 |
| Profile | Account info, sign out, and light/dark mode toggle | Tab | `src/app/(tabs)/profile.tsx` | 10, 11 |
| Sign in / Sign up | Create an account or sign in with email and password | Stack | `src/app/sign-in.tsx`, `app/sign-up.tsx` | 10, 11 |
 
Guests can browse Explore and Destination details. Saving destinations and planning trips need an account, and the app sends guests to Profile or Sign in when they try.
 
## Features
 
### Discover and Explore
- **Explore destinations:** Browse a list of travel destinations loaded from Supabase.
- **Search and filter:** Search by name and filter by category
- **Destination details:** Open any destination to see more information on its own page.
### Save and Plan
- **Bucket list:** Save destinations you want to visit and view them in one place. Hearts update instantly and roll back if saving fails.
- **Plan trips:** Create a trip with a form (name, dates, destinations, notes) and see all your trips in the Plan tab.
- **Trip details and editing:** Open a trip to review it, or edit it later.
### Account
- **Sign in and profile:** Create an account and sign in using Supabase authentication. Your session is kept on the device.
- **Dark mode:** Switch between light and dark mode on the Profile tab. The choice is saved on the device.
### Pull to Refresh
Pull down on a screen to reload its data.
 
### Usability and Accessibility
- **Helpful messages:** Loading states, empty states, and form error messages tell the user what is happening.
- **Accessible design:** Colors meet WCAG 2.2 AA, and all touch targets are at least 48 x 48.
- **Large text support:** The Explore screen reflows correctly at 200% text size.
### Built With
- React Native and Expo Router
- FlatList and ScrollView for scrolling lists
- Supabase for authentication and remote data
- TanStack Query (React Query) for loading, caching and updating data
- TanStack Query persist client and AsyncStorage persister for keeping cached data on the device
- `@react-native-community/netinfo` for detecting the network connection
- AsyncStorage for saving the login session and the color mode on the device
- Manrope and Cormorant Garamond fonts (Expo Google Fonts)
- react-native-calendars for the trip date picker
## Getting Started
 
Follow these steps to set up and run Roovia on a clean clone.
 
### Prerequisites
 
Before getting started, make sure you have installed:
 
- Node.js
- pnpm
- Git
- Expo Go on your mobile device, if you want to test the app on your phone.
### 1. Clone the Repository
 
```bash
git clone https://github.com/NikoleDixon/DEV272-TravelApp.git
```
 
Go into the project folder:
 
```bash
cd DEV272-TravelApp
```
 
### 2. Install Dependencies
 
Install the project dependencies using pnpm:
 
```bash
pnpm install
```
 
This project uses pnpm as its package manager. Please do not use npm or yarn to install dependencies.
 
### 3. Install the Expo Packages
 
Run these commands to install the network and offline caching packages. If they are already listed in `package.json`, Expo will keep them at the versions that match your Expo SDK.
 
```bash
pnpm exec expo install @react-native-community/netinfo
pnpm exec expo install @tanstack/react-query @tanstack/react-query-persist-client @tanstack/query-async-storage-persister
```
 
### 4. Set Up Environment Variables
 
Roovia uses Supabase for authentication and remote data. The app needs the following environment variables to connect to the team's Supabase project:
 
```env
EXPO_PUBLIC_SUPABASE_URL=
EXPO_PUBLIC_SUPABASE_KEY=
```
 
**Setting up your `.env` file:**
 
1. Open the main project folder (`DEV272-TravelApp`).
2. Check that the team's `.env` file is present in the project root. It should be included when you clone the repository.
3. If the `.env` file is missing, ask a teammate for the approved environment variable values before creating one.
4. Make sure the file contains both `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_KEY`.
5. Save the file.
6. Restart the Expo development server if it is already running. Expo only reads `.env` changes when it starts.
**Important:**
- Use the team's shared Supabase project credentials. The database tables and destination data already exist there, so no schema setup is needed to run the app (the tables are listed in [Backend: Supabase](#backend-supabase)).
- The publishable key is intended for use in the client application.
- Never use the Supabase `service_role` key or secret key in the app.
- If the app shows "Unable to load destinations" right after setup, check the two values in `.env` first.
### 5. Start the App
 
Run the following command:
 
```bash
pnpm start
```
 
Expo will start the development server. Follow the instructions in the terminal to open the app in an emulator or on your mobile device.
 
## Backend: Supabase
 
Roovia uses [Supabase](https://supabase.com) for sign in and for its database. The app talks to Supabase through one shared client in `src/lib/supabase.ts`. That client reads the two `.env` values above and stores the login session on the device with AsyncStorage.
 
### Authentication
- Email and password sign up and sign in.
- Passwords must be at least 6 characters.
- Sign in state is shared with the whole app through `AuthContext`, which also provides `signIn`, `signUp`, `signOut` and `refreshUser`.
### Database tables
 
| Table | What it stores | Main columns |
| --- | --- | --- |
| `destinations` | The places users can explore | `id`, `name`, `country`, `region`, `category`, `description`, `image_url`, `best_season`, `cost_level` |
| `bucket_items` | Destinations a user saved | `id`, `user_id`, `destination_id`, `created_at` |
| `trips` | A user's trip plans | `id`, `user_id`, `title`, `start_date`, `end_date`, `notes`, `created_at` |
| `trip_destinations` | Which destinations are in which trip | `id`, `trip_id`, `destination_id`, `sort_order` |
| `profiles` | Per-user settings (name and theme) | `id`, `display_name`, `theme`, `created_at` |
 
### How the app code is organized
 
The screens never call Supabase directly. Data moves through three layers:
 
1. **`api/`**: plain functions that run the Supabase queries (for example `fetchDestinations`, `addBucketItem`, `updateTrip`). Each one throws if Supabase returns an error.
2. **`hooks/`**: TanStack Query hooks that wrap the API functions (for example `useDestinations`, `useBucketList`, `useCreateTrip`). They handle loading, errors, caching, and keeping lists up to date after a change.
3. **Screens and components**: call the hooks and show the result.
Saving or removing a bucket list item updates the screen right away (an optimistic update) and rolls back if Supabase returns an error. Every screen shares one query cache, so the Explore and Bucket List tabs always agree.
 
### Shared types
Shared models (`Destination`, `BucketItem`, `Trip`, `TripDestination`, `Profile`) are located in `types/`.
 
## Advanced Feature: Pull to Refresh
 
Users can pull down on a screen to reload its data from Supabase. All screens use one shared hook, `hooks/usePullToRefresh.tsx`, so the feature looks and behaves the same everywhere.
 
### Where it works
 
| Screen | What a pull refreshes |
| --- | --- |
| Explore | Destinations and the saved list |
| Bucket list | Destinations and the saved list (also works when signed out) |
| Plan | The trips list |
| Profile | Re-checks the signed in session |
| Destination details | That destination and the saved list |
| Trip details | The trip, its destinations, and the destination details |
 
Loading, error and "not found" states can also be pulled, so users can retry without a button. Forms (Sign in, Sign up, Create trip, Edit trip) do not use it, because a pull could interrupt someone who is typing.
 
### How it works
- Each screen calls `usePullToRefresh({ queryKeys })` with the data it shows and spreads the result onto its list: `<FlatList {...refreshProps} />` or `<ScrollView {...refreshProps} />`.
- The hook refetches those TanStack Query keys. It also accepts an optional `onRefresh` function for extra work, which Profile uses to re-check the session.
- The spinner uses the app's green accent color in both light and dark mode.
- A second pull is ignored while a refresh is already running.
- It works even when there is nothing to scroll (for example, a search with one result), because the lists use `flexGrow: 1` and iOS bounce is always on.
- The Destination details error screen also keeps a visible **Try Again** button for people who cannot use the pull gesture.
### Permissions
Pull to refresh does not ask for any device permissions. Roovia does not request the camera, photos, location, contacts, microphone or notifications.
 
The app only uses:
- **Network access** to reach Supabase. This needs no prompt.
- **On-device storage** (AsyncStorage) for the login session and the color mode. This needs no prompt.
### Limitations
- Pull to refresh does nothing in a web browser (`RefreshControl` only works on iOS and Android). A visible refresh button would be needed if the app ships on web.
- If the phone is offline, the pull ends without new data and the screen keeps showing what it already had.
## Shared UI Components
 
- **Button:** A reusable button used for different actions in the app. It supports light and dark modes and keeps the same style across screens.
- **DestinationCard:** Shows a destination's image, name, and basic information, with a heart button to save it. It helps users explore destinations and open the Destination Details screen.
- **TripCard:** Shows a trip's title, dates, and destination names on the Plan tab.
- **CategoryFilter:** The row of filter chips shared by the Explore and Bucket List screens.
- **ResultsHeading:** The "All destinations / Showing N places" row under the filters.
- **ScreenHeader:** The title and subtitle at the top of a screen.
- **EmptyState:** Shows a message when there is no content to display, like an empty Bucket List or no search results.
- **LoadingSkeleton:** Shows placeholder content while the app is loading information, so users know the content is coming.
- **ErrorMessage:** Shows a message when something goes wrong and can give users an option to try again.
- **FormField, FormErrorSummary and DatePicker:** The building blocks for the Sign in, Sign up, Create trip and Edit trip forms. They show errors next to each field and in a summary at the top.
- **usePullToRefresh:** The shared hook behind the advanced feature above.
## Testing
 
### Run the automated tests
 
```bash
pnpm test
``` 
The tests use Jest and React Native Testing Library. They do not need a Supabase connection, because the API layer is mocked.
 
### What the automated tests cover
 
**Screens**
 
| Test file | What it checks |
| --- | --- |
| `home.test.tsx` | Explore screen: destination list, search, category filter, and saving a destination. |
| `bucketList.test.tsx` | Bucket List screen: saved destinations, category filter, and the signed-out prompt. |
| `destination-details.test.tsx` | Destination details screen: destination information and the save button. |
| `plan.test.tsx` | Plan screen: trips list, empty state, and the signed-out prompt. |
| `trip-new.test.tsx` | Create trip form: validation errors and saving a new trip. |
| `trip-edit.test.tsx` | Edit trip form: loading a saved trip, validation errors, and saving changes. |
| `trip-details.test.tsx` | Trip details screen: dates, destinations, and notes for one trip. |
| `sign-in.test.tsx` | Sign in form: validation errors, server errors, and a successful sign in. |
| `sign-up.test.tsx` | Sign up form: validation errors, password confirmation, and the "Check your email" message. |
| `profile.test.tsx` | Profile screen: guest view, signed-in account card, dark mode switch, and sign out. |
 
**Components**
 
| Test file | What it checks |
| --- | --- |
| `button.test.tsx` | `Button` shows its title, calls `onPress`, and is disabled when told to be. |
| `error-message.test.tsx` | `ErrorMessage` shows its title and message, and the retry button when `onRetry` is given. |
| `empty-state.test.tsx` | `EmptyState` shows its title and message, and the button only when both button props are given. |
 
**Hooks, context and helpers**
 
| Test file | What it checks |
| --- | --- |
| `useDestinations.test.tsx` | `useDestinations` returns the list of destinations from a mocked `fetchDestinations` call. |
| `useBucketList.test.tsx` | `useBucketList` returns saved destinations and handles save, remove, and signed-out results. |
| `AuthContext.test.tsx` | `AuthProvider` sign in, sign up, sign out, and session loading. |
| `ColorMode.test.tsx` | `ColorModeProvider` switches between light and dark mode and saves the choice on the device. |
| `query-keys.test.ts` | The query key helpers (such as the trips and bucket items keys) return the expected keys. |
| `categories.test.ts` | The category list and `getCategoryLabel` return the right labels for destination categories. |
 
### What is tested by hand
 
These areas are checked manually on a phone or emulator, in both light and dark mode:
 
| Area | What we check |
| --- | --- |
| Authentication | Sign up, sign in, sign out, and the "Check your email" message when confirmation is on. Form errors show for empty, invalid and mismatched fields. |
| Explore | Search, category filters, empty results, loading and error states, and saving a destination with a signed-in account. |
| Bucket list | Saved hearts match between Explore and Bucket List, a failed save rolls back, and guests are sent to Sign in. |
| Trips | Create, view and edit a trip, including form errors, the 500 character notes limit, and an end date that must be after the start date. |
| Pull to refresh | Each screen listed in the Pull to Refresh table reloads its data. |
| Accessibility | Touch targets of at least 48 x 48, color contrast, screen reader labels, and text at 200% size (see Known Issues #163, #164 and #166 for the problems found). |
| User acceptance testing | Classmates tried the app and gave feedback. See file: `docs/uat.md` |
 
## Known Issues
 
| Issue | Title | Owner | Status | Why, and what happens next |
| --- | --- | --- | --- | --- |
| #144 | Keyboard does not dismiss after searching in Explore | Lizbeth | Backlog | Remains unresolved. Improve keyboard dismissal in a future update. |
| #123 | Destinations only support one category | Unassigned | Backlog | Deferred due to time constraints. Add support for multiple categories in the future. |
| #125 | Slow image loading throughout the app | Unassigned | Backlog | Deferred due to time constraints. Improve image loading and caching. |
| #131 | Trip forms display all destinations instead of Bucket List items | Unassigned | Backlog | Deferred due to time constraints. Review whether this change is needed. |
| #132 | No limit on destinations per trip | Unassigned | Backlog | Deferred due to time constraints. Define and implement a destination limit. |
| #134 | Trip editing happens on a separate screen | Unassigned | Backlog | Deferred due to time constraints. Consider allowing users to edit trips directly. |
| #147 | Add email verification during sign-up | Unassigned | Backlog | Suggested during UAT. Consider implementing email verification in a future update. |
| #163 | Explore text cut off and scrolling issues at 200% | Unassigned | Backlog | Accessibility issue remains unresolved. Improve the layout and scrolling for large text. |
| #164 | Bucket List text and layout issues at 200% | Unassigned | Backlog | Accessibility issue remains unresolved. Improve the layout for large text. |
| #166 | Shared header app name is cut off at 200% | Unassigned | Backlog | Accessibility issue remains unresolved. Adjust the shared header to support large text. |
 
These issues remain in the project backlog for future improvements, as Sprint 4 is the final sprint of the project.

## Limitations
 - Destinations are limited to the 20 that are already in the app
 
## Git Workflow
 
To keep the repository organized and avoid conflicts, all team members should follow the same Git workflow.
 
### Branch Rules
 
- `main` is the stable branch and should contain the approved project version.
- `develop` is the branch used for ongoing development.
- Create a separate branch for each task or feature.
- Do not work directly on `main` or `develop`.
- Create branches from the latest `develop` branch.
- Open Pull Requests (PRs) into `develop` when your work is ready for review.
Use these branch naming conventions:
 
| **Branch Type** | **Naming Example** |
| --- | --- |
| Feature | `feature/short-description` |
| Bug fix | `fix/short-description` |
| Documentation | `docs/short-description` |
| Tests | `test/short-description` |
| Styling | `style/short-description` |
 
### Pull Request Rules
 
1. Pull the latest changes from `develop` before creating a new branch.
2. Create a separate branch for your task or feature.
3. Make and commit your changes on that branch.
4. Push your branch to GitHub.
5. Open a Pull Request into `develop`.
6. Include a clear title, description and issue #. Use the agreed commit message style for the PR title (such as `feat: add destination search`) and explain the changes in the description.
7. Request a review from at least one teammate who did not create the PR.
8. Make sure the required checks pass before merging.
9. Address any feedback from the reviewer before merging.
10. After approval, squash and merge the PR into `develop`.
Reviewer assignments will rotate weekly so that all team members have opportunities to review each other's work.
 
### Merge Policy
 
We will use **squash merging** for Pull Requests into `develop`. This combines the commits from a feature branch into one commit, keeping the `develop` branch history easier to follow.
 
Pull Requests should only be merged after the required review and checks are complete.
 
### Commit Message Style
 
Use short, clear commit messages that describe what changed. We will use the following prefixes:
 
| **Prefix** | **Purpose** | **Example** |
| --- | --- | --- |
| `feat:` | Add a new feature | `feat: add destination search` |
| `fix:` | Fix a bug | `fix: correct bucket list display` |
| `docs:` | Update documentation | `docs: update README setup steps` |
| `test:` | Add or update tests | `test: add destination screen tests` |
| `style:` | Formatting or styling changes | `style: format explore screen` |
 