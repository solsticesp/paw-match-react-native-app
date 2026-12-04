# PawMatch – Pet Adoption App

## About the Project

PawMatch is a mobile application developed with React Native and Expo that aims to make pet adoption easier and more accessible.
The application connects people looking to adopt pets with pet owners who want to find loving homes for their animals.
Users can browse available pets, view detailed information, and submit adoption applications. Pet owners can review received applications and accept or decline them.

**APK download:** [https://drive.google.com/file/d/1AOCFGKdbmRaDwIamuard4Rg_JMlj28Gp/view?usp=sharing]

## Features

### User Authentication
- User registration and login.
- Authentication powered by Supabase.
- Form validation for registration and login.
- User-specific application management.

### Pet Listings
- Browse available pets.
- View detailed pet information.
- Search and filter pets.
- View pet details, including name, age, category, location and description.

### Adoption Applications
- Submit adoption applications.
- View sent applications.
- View applications received for your pets.
- Review applicant information and messages.
- Accept or decline adoption applications.
- Automatically reject other pending applications when an adoption is approved.
- Update pet status when an adoption is completed.

### Pet Management
- Add new pets.
- Manage your pet listings.
- Track pet adoption status (Available or Adopted).

## Technologies Used

- **React Native** – Mobile application framework.
- **Expo** – Development and build platform.
- **JavaScript** – Application programming language.
- **Supabase** – Backend services, authentication and database.
- **PostgreSQL** – Relational database.
- **React Navigation** – Application navigation.
- **Axios** – HTTP requests to the Supabase API.
- **Expo Location** – Access to device location.
- **React Native Gesture Handler** – Gesture-based interactions.

## Getting Started

### Prerequisites

Before running the application, make sure you have installed:

- Node.js
- npm
- Expo Go (for testing on a physical device)
- A Supabase account

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
```

2. Navigate to the project directory:

```bash
cd paw-match-react-native-app
```

3. Install dependencies:

```bash
npm install
```

4. Configure your Supabase connection.

Create a Supabase project and configure the project URL and API key according to the application's API configuration.

```dotenv
EXPO_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
EXPO_PUBLIC_SUPABASE_KEY=YOUR_SUPABASE_ANON_KEY
```

The app expects Supabase Auth and REST endpoints, `pets`, `categories`, and `applications` data, a Storage bucket named `pets`, and the `accept_adoption_application` RPC used when an owner approves an application. Configure the database schema, relationships, and Row Level Security policies in Supabase.

5. Start the app:

```bash
npm start
```

Then follow the Expo CLI instructions to open the app on a device or emulator. The available package scripts also include:

```bash
npm run android
npm run ios
npm run web
```

## Functional Guide

### 1. Project Overview

**Application Name:** PawMatch  
**Application Category / Topic:** Pet adoption

**Main Purpose (2–4 sentences):**  
PawMatch helps people discover pets listed for adoption and submit adoption applications. Pet owners can publish and manage listings, then review and respond to applications and also send addoption apllications to other owners. The app connects prospective adopters and pet owners through pet listings and application status tracking.

### 2. User Access & Permissions

**Guest (Not Authenticated)**  
Guests can access the Login and Sign Up screens. The app does not show the main tabs until its user state is considered authenticated.

**Authenticated User**

- **Main sections / tabs:** Home (featured pets), My Pets (the user's listings), Applications (sent and received), and Profile.
- **Details screens:** Pet Details, Find a Pet, Adoption Application, Add/Edit Pet, and Application Details.
- **Create / Edit / Delete actions:** Create pet listings and adoption applications; edit or delete the user's pet listings; approve or reject received applications.

### 3. Authentication & Session Handling

**Authentication Flow**

1. On startup, the app loads the saved user state from SecureStore while the root navigator initially has no authenticated user.
2. The root navigator displays Login and Sign Up when there is no user state; otherwise it displays the main app.
3. Login sends credentials to Supabase Auth. On success, the returned user and access token are saved to the user state and the token is applied to the API clients. Registration sends the user's name, email, and password to Supabase Auth and stores the returned user.
4. Logout clears the user state, which removes the saved session and returns the app to the authentication screens.

**Session Persistence**

- User state is persisted using `expo-secure-store`.
- On a later app launch, the saved state is loaded to restore the user and reopen the main app. The API clients receive the saved access token when one is present.

### 4. Navigation Structure

**Root Navigation Logic**

- A root Stack Navigator conditionally exposes Login and Sign Up for guests, or the authenticated Main App.
- Main screens are not available through the guest navigation tree.

**Main Navigation**

- Four bottom-tab sections: Home, My Pets, Applications, and Profile.
- There are 11 registered screens across authentication, tabs, and app workflows.

**Nested Navigation**

- The root Stack contains the authenticated navigator, which contains a bottom-tab navigator and another Stack Navigator for tab content and pushed screens.
- The nested stack includes Pet Details, Find a Pet, Adoption Application, Add/Edit Pet, and Application Details. These screens use pet or application data supplied by navigation parameters.

### 5. List → Details Flow

**List / Overview Screen**

- Home shows featured available pets fetched from Supabase. Find a Pet shows the pet list with text search and category filters. My Pets shows listings owned by the signed-in user.
- Users can browse, search, filter, refresh the Find a Pet list, and select a pet card to open its details.

**Details Screen**

- Selecting a pet navigates to Pet Details.
- Pet Details receives `petId` and fetches the pet and its category from Supabase.
- The Adoption Application screen receives the selected `pet` object. Add/Edit Pet can receive an optional `petId`; Application Details receives an `application` object and a `type` (`sent` or `received`).

### 6. Data Source & Backend

**Backend Type:** Real backend — Supabase (Auth, REST/PostgREST data access, and Storage), accessed using Axios. The app's primary pet, category, and application screens fetch data from the backend.

### 7. Data Operations (CRUD)

**Read (GET)**

- Home fetches featured available pets.
- Find a Pet fetches pets and categories; Pet Details fetches one pet.
- My Pets fetches the signed-in user's listings.
- Applications fetches sent or received applications for the signed-in user.

**Create (POST)**

- Add Pet uploads a selected local photo to Supabase Storage when applicable, then creates a pet listing.
- Adoption Application submits the applicant's information and the selected pet ID.

**Update / Delete (Mutation)**

- **Update:** Pet listings are edited with a Supabase PATCH request. Application status is updated with PATCH when rejected; approval uses the `accept_adoption_application` RPC.
- **Delete:** Owners can delete their pet listing. The API also attempts to remove its uploaded image.
- **UI after changes:** Add/Edit Pet returns to the previous screen, which reloads its data when focused. Deleted pets are also immediately removed from the current My Pets list. Application status actions return to the list after success.

### 8. Forms & Validation

**Forms Used**

- Login
- Sign Up
- Add/Edit Pet
- Adoption Application

### 9. Validation Rules

Validation is implemented with custom functions for authentication forms and inline checks in the pet and application forms.

- **First and last name (Sign Up):** Both fields are required after trimming whitespace.
- **Email (Login and Sign Up):** Required and must match the app's basic email pattern.
- **Password (Sign Up):** Required and at least 8 characters. The confirmation field must exactly match the password.
- **Login password:** Required.
- **Pet name and species:** Both are required when creating or editing a listing.
- **Application full name, email, and phone:** All must be non-empty. The application form does not currently validate the email format.

### 10. Native Device Features

**Used Native Feature(s)**

- Camera and image picker
- Location

**Usage Description**

- Add/Edit Pet lets the owner choose an image from the photo library or take a photo. The selected local image is uploaded to the Supabase `pets` Storage bucket when the listing is saved.
- Add/Edit Pet can request foreground location permission, read the current coordinates, reverse-geocode them, and fill the listing's location with a city and country.
- Camera, media-library, and location access depend on device permissions.

### 11. Typical User Flow

1. Authentication: New users create an account by providing their personal information, while returning users log in using their existing credentials.
2. Discovering Pets: After logging in, users are welcomed by the Home screen, where they can explore featured pets. They can also navigate to the Find a Pet section to browse all available listings and filter pets by category, such as dogs, cats, or other animals.
3. Viewing Pet Details: Users can select a pet to access its detailed profile, which includes information such as its name, species, age, location, description, and photo.
4. Submitting an Adoption Application: Users interested in adopting a pet can complete and submit an adoption application by providing their contact information and a personal message.
5. Managing Applications: Pet owners can access applications submitted for their listings, review the applicant's information, and either approve or reject adoption requests. Users can also track the status of applications they have submitted.
6. Managing Pet Listings: Through the My Pets section, pet owners can create new listings and manage their existing ones. Each pet card includes hidden Edit and Delete actions that become visible when the user swipes the card to the left. The Edit option allows owners to update pet information, while Delete removes a listing.

### 12. Error & Edge Case Handling

- **Authentication errors:** Login and Sign Up validate required fields and show validation alerts. Registration failures are shown in an alert. Login API failures are currently logged and rethrown, but the Login screen does not display a dedicated user-facing network/authentication error.
- **Network or data errors:** Data-fetch and mutation paths generally show an alert and/or log the error. My Pets and Applications show loading indicators while fetching. The Home and Find a Pet screens do not currently distinguish their initial loading state from an empty result.
- **Empty or missing data:** My Pets, sent/received Applications, and Find a Pet provide empty-list messages. Pet Details displays “Pet not found” if no pet is available for the supplied ID.
- **Permissions:** The photo picker displays an alert when camera or media-library permission is denied. Location-permission denial does not currently have complete user-facing handling.

## Future Improvements

- Favourite pets functionality.
- Push notifications for application status updates.
- Improved search and filtering options.
- User profile management.
- Additional pet information and adoption-related features.