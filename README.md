# PawMatch – Pet Adoption App

## About the Project

PawMatch is a mobile application developed with React Native and Expo that aims to make pet adoption easier and more accessible.

The application connects people looking to adopt pets with pet owners who want to find loving homes for their animals.

Users can browse available pets, view detailed information, and submit adoption applications. Pet owners can review received applications and accept or decline them.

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

## Project Structure

PawMatch/
├── api/
├── components/
├── contexts/
├── navigation/
├── screens/
├── styles/
├── utils/
├── App.js
└── package.json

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
cd PawMatch
```

3. Install dependencies:

```bash
npm install
```

4. Configure your Supabase connection.

Create a Supabase project and configure the project URL and API key according to the environment variables used in the application.

5. Start the development server:

```bash
npx expo start
```

6. Run the application using Expo Go or an available emulator.

## Database

PawMatch uses Supabase as its backend.

The database stores information about:

- User accounts
- Pets
- Pet categories
- Adoption applications

The application uses Supabase authentication to manage user sessions and PostgreSQL functions to handle operations such as approving adoption applications.

## Future Improvements

- Favourite pets functionality.
- Push notifications for application status updates.
- Improved search and filtering options.
- User profile management.
- Additional pet information and adoption-related features.

## Author

Developed as a student project.
