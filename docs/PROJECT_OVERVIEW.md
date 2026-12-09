# Project Overview

## Objective
Provide a simple mobile interface for maintaining a small student directory.

## Main modules
1. Dashboard — summary counts and recently added students.
2. Student directory — searchable list of records.
3. Student details — complete record with edit and delete actions.
4. Student form — validates required fields and email format.

## Data flow
The StudentProvider owns the student array. Screens read and modify it through the useStudents hook. This keeps the demo simple and avoids passing callbacks through many component levels.

## Limitations
Data is stored in memory only. Closing or reloading the app restores the sample data. There is no login, remote API, database, or role-based access control.