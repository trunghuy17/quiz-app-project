#Quiz-app
- React + typescript
- Material UI
- Redux

# Task
1. Dasboard page
  - Form
    - Category field
    - Diffciculty field
    - Type Field
    - Amount Field
  - Navigate to question page when submit
2. Question page
  - Auto generate answer on each question
  - Count time
  - Show score
  - Navigate to final score when select all question

3. Final-score page
  - Form
    - First name field
    - Last name field
    - Email field
  - Navgita to Leader board when submit
4. Leader-board page
  - Show list user
  - Export csv
 
# Breakdown
  - Step 1: Configuration route
    - Dashboard
    - Question
    - Final score
    - Leader board
  - Step 2: Dashboard page
    - Create UI:
      - Material App Bar: Responsive App bar with Drawer
    - Create from: 
      - Material UI: FormControl, Button, SelectFeild
      - Validate form
    - Call api Category data: 
      - Api: 'https://opentdb.com/api_category.php'
      - Fetch data

    - Navigate to Question page when submit
  - Step 3: Question page
    - Create UI: 
      - Material UI: Typography, Box, Button
  - Step 4: Finalscore page
    - Create UI: 
      - Material UI: Tyography, Stack, TextField, Box, Button
    - Navigate to Leaderboard page
  - Step 5: Leaderboard page
