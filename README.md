# Student Management System

A beginner-friendly mobile application built with React Native and Expo. It helps a teacher or class representative keep a simple student directory, view class statistics, search records, and add, edit, or delete students.

## Features
- Dashboard with total students and course/year summaries
- Student directory with live search
- Add and edit student records
- Student detail view and delete action
- Form validation and sample records
- In-memory state using React Context (records reset when the app restarts)

## Requirements
- Node.js (LTS)
- npm
- Expo Go on a phone, or an Android/iOS simulator

## Run locally
```bash
npm install
npx expo start
```
Scan the QR code with Expo Go. Press `a` for Android emulator or `i` for iOS simulator.

## Student fields
Each record contains an ID, full name, student number, course, year level, and email address.

## Project structure
```
.
├── App.js
├── app.json
├── package.json
└── src
    ├── components
    ├── context
    ├── data
    ├── navigation
    ├── screens
    ├── theme
    └── utils
```

## Notes
This is a learning/demo project. It uses local sample data and does not connect to a backend or database. Add authentication and persistent storage before using it with real student information.