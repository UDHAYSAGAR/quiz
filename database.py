import sqlite3
import os

DB_FILE = "quiz.db"

def get_connection():
    """Establishes a connection to the SQLite database."""
    return sqlite3.connect(DB_FILE)

def setup_database():
    """Creates the questions table and populates it with sample questions if empty."""
    conn = get_connection()
    cursor = conn.cursor()
    
    # Create the questions table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS questions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            topic TEXT NOT NULL,
            difficulty TEXT NOT NULL,
            question TEXT NOT NULL,
            option_a TEXT NOT NULL,
            option_b TEXT NOT NULL,
            option_c TEXT NOT NULL,
            option_d TEXT NOT NULL,
            correct_answer TEXT NOT NULL
        )
    """)
    conn.commit()
    
    # Check if we already have questions
    cursor.execute("SELECT COUNT(*) FROM questions")
    count = cursor.fetchone()[0]
    
    if count == 0:
        # Sample questions across all 5 topics and 3 difficulties (75 questions)
        # Topics: Python, SQL, DSA, Aptitude, Verbal Ability
        # Difficulties: Easy, Medium, Hard
        # Answers are mixed (A, B, C, D) for realism
        sample_questions = [
            # ======================== PYTHON ========================
            # Python Easy
            ("Python", "Easy", "What is the output of print(2 ** 3)?", "6", "8", "9", "5", "B"),
            ("Python", "Easy", "Which of the following is a mutable data type in Python?", "tuple", "list", "string", "int", "B"),
            ("Python", "Easy", "How do you start a comment in Python?", "//", "/*", "#", "--", "C"),
            ("Python", "Easy", "Which function is used to get the length of a list in Python?", "length()", "len()", "size()", "count()", "B"),
            ("Python", "Easy", "What is the correct file extension for Python files?", ".pyt", ".py", ".python", ".pyw", "B"),
            
            # Python Medium
            ("Python", "Medium", "How do you append an element 'x' to a list named 'my_list'?", "my_list.add(x)", "my_list.append(x)", "my_list.insert(x)", "my_list.push(x)", "B"),
            ("Python", "Medium", "What is the output of list(map(lambda x: x*2, [1, 2, 3]))?", "[1, 4, 9]", "[2, 4, 6]", "[1, 2, 3, 1, 2, 3]", "[2, 2, 2]", "B"),
            ("Python", "Medium", "Which block is used to handle exceptions in Python?", "try-catch", "try-except", "do-catch", "try-finally", "B"),
            ("Python", "Medium", "What is the primary purpose of the '__init__' method in a Python class?", "To destroy class instances", "To initialize a newly created class object", "To import external packages", "To inherit a parent class", "B"),
            ("Python", "Medium", "What is the output of 'abc'.upper()?", "abc", "Abc", "ABC", "Error", "C"),
            
            # Python Hard
            ("Python", "Hard", "What is a decorator in Python?", "A class constructor", "A function that takes another function to extend its behavior", "A package management command", "A styling configuration sheet", "B"),
            ("Python", "Hard", "What is the purpose of the 'yield' keyword in Python?", "To skip the current loop iteration", "To terminate program execution", "To return a permanent value and exit", "To temporarily suspend execution and return a generator value", "D"),
            ("Python", "Hard", "Which of the following describes Python's Global Interpreter Lock (GIL)?", "It enables true multi-core parallel processing", "It blocks access to database transactions", "It allows only one thread to execute Python bytecode at a time", "It compiles Python structures into C modules", "C"),
            ("Python", "Hard", "Which built-in module in Python provides support for regular expressions?", "regex", "regexp", "re", "match", "C"),
            ("Python", "Hard", "How can you define a variable-length positional argument list in a Python function?", "**kwargs", "*args", "args[]", "&args", "B"),

            # ======================== SQL ========================
            # SQL Easy
            ("SQL", "Easy", "What does SQL stand for?", "Strong Query Language", "Structured Query Language", "Simple Query Language", "System Query Language", "B"),
            ("SQL", "Easy", "Which keyword is used to retrieve data from a database table?", "GET", "EXTRACT", "SELECT", "FETCH", "C"),
            ("SQL", "Easy", "Which database constraint ensures that all values in a column are distinct?", "NOT NULL", "UNIQUE", "PRIMARY KEY", "FOREIGN KEY", "B"),
            ("SQL", "Easy", "Which clause is used to filter records in SQL?", "HAVING", "GROUP BY", "WHERE", "ORDER BY", "C"),
            ("SQL", "Easy", "Which command is used to add new rows into a database table?", "ADD RECORD", "INSERT INTO", "UPDATE", "CREATE", "B"),
            
            # SQL Medium
            ("SQL", "Medium", "Which join returns all records when there is a match in either left or right table?", "INNER JOIN", "FULL OUTER JOIN", "LEFT JOIN", "RIGHT JOIN", "B"),
            ("SQL", "Medium", "How do you sort the results of a query in descending order?", "ORDER BY col DESC", "SORT BY col DESC", "ORDER BY col DOWN", "GROUP BY col DESC", "A"),
            ("SQL", "Medium", "What is the default port for a PostgreSQL database?", "3306", "1521", "5432", "1433", "C"),
            ("SQL", "Medium", "Which aggregate function is used to return the total number of rows in a table?", "SUM()", "COUNT()", "AVG()", "TOTAL()", "B"),
            ("SQL", "Medium", "Which keyword is used to discard duplicate values in a SELECT query?", "UNIQUE", "DISTINCT", "DIFFERENT", "SINGLE", "B"),
            
            # SQL Hard
            ("SQL", "Hard", "What is the main difference between WHERE and HAVING clauses?", "WHERE applies to grouped data, HAVING applies to indvidiual rows", "WHERE filters rows before grouping, HAVING filters groups after GROUP BY", "There is no functional difference between them", "WHERE is only for queries, HAVING is only for updates", "B"),
            ("SQL", "Hard", "What is the purpose of an Index in SQL databases?", "To allocate more storage space", "To speed up data retrieval operations", "To ensure referential integrity", "To partition tables automatically", "B"),
            ("SQL", "Hard", "Which normal form is satisfied if a table contains no repeating groups?", "1NF", "2NF", "3NF", "BCNF", "A"),
            ("SQL", "Hard", "What do the ACID properties stand for in transaction management?", "Accuracy, Consistency, Isolation, Durability", "Atomicity, Consistency, Isolation, Durability", "Action, Commit, Index, Data", "Atomicity, Complexity, Isolation, Durability", "B"),
            ("SQL", "Hard", "What does a transactional ROLLBACK statement do?", "Deletes all tables in the current schema", "Reverts all changes since the last committed state", "Saves all current changes to disk", "Optimizes indexes for faster queries", "B"),

            # ======================== DSA ========================
            # DSA Easy
            ("DSA", "Easy", "Which data structure operates on a Last In First Out (LIFO) order?", "Queue", "Stack", "Heap", "Linked List", "B"),
            ("DSA", "Easy", "What is the time complexity of searching an element in a balanced Binary Search Tree (average case)?", "O(N)", "O(1)", "O(log N)", "O(N log N)", "C"),
            ("DSA", "Easy", "Which of the following is a linear data structure?", "Tree", "Array", "Graph", "Heap", "B"),
            ("DSA", "Easy", "Which algorithm is famous for finding the shortest path in a weighted graph with no negative weights?", "Prim's Algorithm", "Dijkstra's Algorithm", "Kruskal's Algorithm", "DFS Algorithm", "B"),
            ("DSA", "Easy", "What is the index of the first element in a standard array in languages like Python or C?", "-1", "1", "0", "None", "C"),
            
            # DSA Medium
            ("DSA", "Medium", "What is the worst-case time complexity of standard Quick Sort?", "O(N log N)", "O(N^2)", "O(N)", "O(log N)", "B"),
            ("DSA", "Medium", "Which tree traversal visits nodes in the following order: Left, Root, Right?", "Pre-order", "Post-order", "In-order", "Level-order", "C"),
            ("DSA", "Medium", "How is a circular queue typically implemented to save space?", "Using pointers", "Using double linked lists", "Using a BST", "Using modulo arithmetic on array indexes", "D"),
            ("DSA", "Medium", "Which search algorithm requires the dataset to be sorted beforehand?", "Linear Search", "Binary Search", "Depth First Search", "Breadth First Search", "B"),
            ("DSA", "Medium", "What is a hash collision?", "Running out of memory in a hash map", "When two different keys produce the same hash value", "Overwriting a key in a map", "A syntax error in a hash calculation", "B"),
            
            # DSA Hard
            ("DSA", "Hard", "What is the time complexity to insert a node at the beginning of a Doubly Linked List (given the head)?", "O(N)", "O(1)", "O(log N)", "O(N^2)", "B"),
            ("DSA", "Hard", "Which data structure is most appropriate to implement Breadth First Search (BFS)?", "Stack", "Queue", "Max-Heap", "BST", "B"),
            ("DSA", "Hard", "What is the primary structural difference between a general tree and a general graph?", "Trees have cycles, graphs do not", "Trees use pointers, graphs use arrays", "Graphs can have cycles, whereas trees are connected and acyclic", "Graphs cannot have vertices", "C"),
            ("DSA", "Hard", "What is the time complexity of the Floyd-Warshall all-pairs shortest path algorithm?", "O(V^2)", "O(V^3)", "O(E log V)", "O(V * E)", "B"),
            ("DSA", "Hard", "Which of the following is a self-balancing binary search tree?", "Binary Search Tree", "AVL Tree", "Heap", "Trie", "B"),

            # ======================== APTITUDE ========================
            # Aptitude Easy
            ("Aptitude", "Easy", "If a car travels at a speed of 60 km/h, how far will it travel in 1.5 hours?", "80 km", "90 km", "120 km", "100 km", "B"),
            ("Aptitude", "Easy", "What is 15% of 200?", "20", "30", "40", "15", "B"),
            ("Aptitude", "Easy", "A sum of money doubles itself in 10 years at simple interest. What is the annual interest rate?", "5%", "10%", "15%", "20%", "B"),
            ("Aptitude", "Easy", "Find the average of the first five prime numbers (2, 3, 5, 7, 11).", "4.2", "5.6", "6.8", "7.2", "B"),
            ("Aptitude", "Easy", "The ratio of two numbers is 3:4 and their sum is 70. Find the larger number.", "30", "40", "50", "35", "B"),
            
            # Aptitude Medium
            ("Aptitude", "Medium", "A train 150m long passes a telegraph pole in 15 seconds. What is the speed of the train in km/h?", "10 km/h", "36 km/h", "54 km/h", "45 km/h", "B"),
            ("Aptitude", "Medium", "Two pipes A and B can fill a tank in 20 and 30 minutes respectively. If both are opened together, how long will they take to fill it?", "10 minutes", "12 minutes", "15 minutes", "25 minutes", "B"),
            ("Aptitude", "Medium", "A shopkeeper sells an item for $120, making a profit of 20%. What was the cost price of the item?", "$90", "$100", "$110", "$95", "B"),
            ("Aptitude", "Medium", "A, B and C start a business with investments of $12000, $15000 and $18000. Find B's share out of a total profit of $9000.", "$2400", "$3000", "$3600", "$3200", "B"),
            ("Aptitude", "Medium", "In how many different ways can the letters of the word 'CAT' be arranged?", "3", "6", "9", "12", "B"),
            
            # Aptitude Hard
            ("Aptitude", "Hard", "A father is 3 times as old as his son. After 15 years, the father will be twice as old as the son. What is the father's current age?", "40 years", "45 years", "50 years", "35 years", "B"),
            ("Aptitude", "Hard", "A container holds 40 liters of milk. 4 liters of milk is taken out and replaced with water. This process is repeated 2 more times. How much pure milk is left?", "30 liters", "29.16 liters", "32.4 liters", "28 liters", "B"),
            ("Aptitude", "Hard", "A boat goes 40 km upstream in 8 hours and 36 km downstream in 6 hours. What is the speed of the boat in still water?", "5 km/h", "5.5 km/h", "6 km/h", "4.5 km/h", "B"),
            ("Aptitude", "Hard", "Three unbiased coins are tossed. What is the probability of getting at least 2 heads?", "1/4", "1/2", "3/8", "5/8", "B"),
            ("Aptitude", "Hard", "What is the value of: 12! / (10! * 2!) ?", "55", "66", "132", "60", "B"),

            # ======================== VERBAL ABILITY ========================
            # Verbal Ability Easy
            ("Verbal Ability", "Easy", "Identify the antonym of the word 'ELEVATE':", "Promote", "Lower", "Raise", "Heighten", "B"),
            ("Verbal Ability", "Easy", "Choose the correct spelling of the following word:", "Recieve", "Receive", "Recive", "Riceive", "B"),
            ("Verbal Ability", "Easy", "Complete the sentence: 'She _______ her homework before going to bed.'", "finish", "finished", "finishing", "is finish", "B"),
            ("Verbal Ability", "Easy", "Find the synonym of 'BRIEF':", "Long", "Short", "Clear", "Heavy", "B"),
            ("Verbal Ability", "Easy", "What is the plural of 'Child'?", "Childs", "Children", "Childrens", "Childes", "B"),
            
            # Verbal Ability Medium
            ("Verbal Ability", "Medium", "Choose the correct verb form to fill in the blank: 'If it rains tomorrow, we _______ the outdoor matches.'", "cancel", "will cancel", "cancelled", "would cancel", "B"),
            ("Verbal Ability", "Medium", "Complete the famous idiom: 'Kill two birds with one _______.'", "bullet", "stone", "arrow", "hand", "B"),
            ("Verbal Ability", "Medium", "Identify the word from the options below that carries a positive connotation:", "Stubborn", "Resolute", "Obstinate", "Pigheaded", "B"),
            ("Verbal Ability", "Medium", "What is the synonym of 'ABUNDANT'?", "Scarce", "Plentiful", "Rare", "Heavy", "B"),
            ("Verbal Ability", "Medium", "What is the antonym of the word 'OPTIMISTIC'?", "Cheerful", "Pessimistic", "Hopeful", "Positive", "B"),
            
            # Verbal Ability Hard
            ("Verbal Ability", "Hard", "Find the synonym of the word 'PRAGMATIC':", "Unrealistic", "Practical", "Idealistic", "Dreamy", "B"),
            ("Verbal Ability", "Hard", "Choose the correct preposition: 'The manager was angry _______ him for being late.'", "on", "with", "at", "upon", "B"),
            ("Verbal Ability", "Hard", "Identify the correct passive voice version of: 'The chef cooked the meal.'", "The chef was cooking the meal.", "The meal was cooked by the chef.", "The meal had been cooked by the chef.", "The meal cooks by the chef.", "B"),
            ("Verbal Ability", "Hard", "What is a synonym for 'CANDID'?", "Secretive", "Honest and Frank", "Sweet", "Tricky", "B"),
            ("Verbal Ability", "Hard", "What is the antonym of the word 'MITIGATE'?", "Relieve", "Aggravate", "Lessen", "Soothe", "B")
        ]
        
        cursor.executemany("""
            INSERT INTO questions (topic, difficulty, question, option_a, option_b, option_c, option_d, correct_answer)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        """, sample_questions)
        conn.commit()
    
    conn.close()

def get_random_questions(topic, difficulty, limit=5):
    """Fetches random questions of a specific topic and difficulty from the database."""
    # Ensure database is set up
    setup_database()
    
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("""
        SELECT question, option_a, option_b, option_c, option_d, correct_answer
        FROM questions
        WHERE topic = ? AND difficulty = ?
        ORDER BY RANDOM()
        LIMIT ?
    """, (topic, difficulty, limit))
    
    rows = cursor.fetchall()
    conn.close()
    
    questions = []
    for row in rows:
        questions.append({
            "question": row[0],
            "option_a": row[1],
            "option_b": row[2],
            "option_c": row[3],
            "option_d": row[4],
            "correct_answer": row[5]
        })
    return questions

if __name__ == "__main__":
    print("Setting up the SQLite database and adding sample questions...")
    setup_database()
    print("Database is ready!")
