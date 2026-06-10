# Smart Quiz App

## Project Overview

Smart Quiz App is a simple terminal-based quiz application developed using Python and SQLite. Users can select a topic and difficulty level, answer multiple-choice questions, and view their final score at the end of the quiz.

## Features

* Topic Selection (Python, SQL, DSA, Aptitude, Verbal Ability)
* Difficulty Levels (Easy, Medium, Hard)
* Random Question Generation
* Multiple Choice Questions (MCQs)
* Instant Answer Validation
* Final Score Calculation
* SQLite Database Integration

## Technologies Used

* Python
* SQLite

## Database Schema

### questions

| Column         | Type                |
| -------------- | ------------------- |
| id             | INTEGER PRIMARY KEY |
| topic          | TEXT                |
| difficulty     | TEXT                |
| question       | TEXT                |
| option_a       | TEXT                |
| option_b       | TEXT                |
| option_c       | TEXT                |
| option_d       | TEXT                |
| correct_answer | TEXT                |

## Project Structure

```text
smart_quiz_app/
│
├── main.py
├── database.py
├── quiz.db
└── README.md
```

## How to Run

1. Open the project folder.
2. Run the following command:

```bash
python main.py
```

3. Select a topic.
4. Select a difficulty level.
5. Answer the questions and view your final score.

## Sample Topics

* Python
* SQL
* DSA
* Aptitude
* Verbal Ability

## Future Improvements

* More Questions
* Timer-Based Quiz
* Score History
* User Profiles

## Author

Developed as a Python and SQLite Mini Project.
