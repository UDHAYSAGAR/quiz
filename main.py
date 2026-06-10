import sys
from database import setup_database, get_random_questions

def clear_screen():
    """Prints empty lines to mimic a clean console view."""
    print("\n" * 20)

def display_main_menu():
    """Displays the standard app landing menu and returns the selected option."""
    print("================================")
    print("         SMART QUIZ APP         ")
    print("================================")
    print("1. Start Quiz")
    print("2. Exit")
    print("================================")
    
    choice = input("Enter choice (1-2): ").strip()
    return choice

def choose_topic():
    """Displays the topic choices and returns the name of the topic chosen."""
    while True:
        print("\nChoose Topic:\n")
        print("1. Python")
        print("2. SQL")
        print("3. DSA")
        print("4. Aptitude")
        print("5. Verbal Ability")
        print("--------------------------------")
        
        choice = input("Select a topic (1-5): ").strip()
        
        # Match choice to appropriate topic name
        if choice == "1":
            return "Python"
        elif choice == "2":
            return "SQL"
        elif choice == "3":
            return "DSA"
        elif choice == "4":
            return "Aptitude"
        elif choice == "5":
            return "Verbal Ability"
        else:
            print("Invalid input! Please select a number from 1 to 5.")

def choose_difficulty():
    """Displays the difficulty options and returns the chosen difficulty string."""
    while True:
        print("\nChoose Difficulty Level:\n")
        print("1. Easy")
        print("2. Medium")
        print("3. Hard")
        print("--------------------------------")
        
        choice = input("Select difficulty (1-3): ").strip()
        
        if choice == "1":
            return "Easy"
        elif choice == "2":
            return "Medium"
        elif choice == "3":
            return "Hard"
        else:
            print("Invalid input! Please select 1, 2, or 3.")

def start_quiz():
    """Main quiz runner that selects a topic, difficulty, fetches 5 random questions,
    iterates through them, takes user input, and shows intermediate and final stats."""
    
    # 1. Choose topic
    topic = choose_topic()
    
    # 2. Choose difficulty
    difficulty = choose_difficulty()
    
    # 3. Fetch questions from SQLite
    print(f"\nFetching 5 random questions for {topic} ({difficulty})...")
    questions = get_random_questions(topic, difficulty, limit=5)
    
    if not questions:
        print("Error: No questions found in the database. Creating dummy database...")
        setup_database()
        questions = get_random_questions(topic, difficulty, limit=5)
        if not questions:
            print("Still no questions found. Please check database setup.")
            return

    correct_count = 0
    wrong_count = 0
    total_questions = len(questions)
    
    print("\n--- Quiz Started! Best of Luck! ---")
    
    # 4. Display each question
    for i, q in enumerate(questions, 1):
        print("\n--------------------------------")
        print(f"Question {i} of {total_questions}:")
        print(q["question"])
        print()
        print(f"A. {q['option_a']}")
        print(f"B. {q['option_b']}")
        print(f"C. {q['option_c']}")
        print(f"D. {q['option_d']}")
        print("--------------------------------")
        
        # Take user input and keep requesting until valid input is given
        user_ans = ""
        while True:
            ans = input("Enter your answer (A, B, C, or D): ").strip().upper()
            if ans in ["A", "B", "C", "D"]:
                user_ans = ans
                break
            else:
                print("Invalid response. Please enter only A, B, C, or D.")
                
        # Immediately display result
        correct_ans = q["correct_answer"].upper()
        if user_ans == correct_ans:
            print("\nCorrect!")
            correct_count += 1
        else:
            print("\nWrong!")
            # Get the option text to display nicely
            opt_key = f"option_{correct_ans.lower()}"
            correct_text = q[opt_key]
            print(f"Correct Answer: {correct_ans}. {correct_text}")
            wrong_count += 1
            
        input("\nPress Enter to continue...")

    # 5. Show final score report
    score_percentage = int((correct_count / total_questions) * 100) if total_questions > 0 else 0
    
    print("\n================================")
    print("         Quiz Finished          ")
    print("================================")
    print(f"Total Questions: {total_questions}")
    print(f"Correct Answers: {correct_count}")
    print(f"Wrong Answers: {wrong_count}")
    print(f"Score: {score_percentage}%")
    print("================================")
    input("\nPress Enter to return to Main Menu...")

def main():
    """Main program entry point containing the running game loop."""
    # Run the initial database creation and seed script
    setup_database()
    
    while True:
        clear_screen()
        choice = display_main_menu()
        
        if choice == "1":
            start_quiz()
        elif choice == "2":
            print("\nThank you for playing the Smart Quiz App! Goodbye!\n")
            sys.exit(0)
        else:
            print("\nInvalid selection! Please enter 1 to Start Quiz or 2 to Exit.")
            input("Press Enter to continue...")

if __name__ == "__main__":
    main()
