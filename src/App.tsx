import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Terminal as TerminalIcon, 
  Database, 
  FileCode, 
  Play, 
  RefreshCw, 
  HelpCircle, 
  CheckCircle, 
  AlertCircle, 
  FileText, 
  Layers, 
  Sparkles,
  ChevronRight,
  Info
} from "lucide-react";

// ==========================================
// SAMPLE QUESTIONS LIST FOR CLIENT FALLBACK
// ==========================================
interface FallbackQuestion {
  question: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  correct_answer: string;
}

const FALLBACK_QUESTIONS: Record<string, Record<string, FallbackQuestion[]>> = {
  "Python": {
    "Easy": [
      { question: "What is the output of print(2 ** 3)?", option_a: "6", option_b: "8", option_c: "9", option_d: "5", correct_answer: "B" },
      { question: "Which of the following is a mutable data type in Python?", option_a: "tuple", option_b: "list", option_c: "string", option_d: "int", correct_answer: "B" },
      { question: "How do you start a comment in Python?", option_a: "//", option_b: "/*", option_c: "#", option_d: "--", correct_answer: "C" },
      { question: "Which function gets the length of a list in Python?", option_a: "length()", option_b: "len()", option_c: "size()", option_d: "count()", correct_answer: "B" },
      { question: "What is the correct file extension for Python files?", option_a: ".pyt", option_b: ".py", option_c: ".python", option_d: ".pyw", correct_answer: "B" }
    ],
    "Medium": [
      { question: "How do you append 'x' to 'my_list' in Python?", option_a: "my_list.add(x)", option_b: "my_list.append(x)", option_c: "my_list.insert(x)", option_d: "my_list.push(x)", correct_answer: "B" },
      { question: "What is the output of: list(map(lambda x: x*2, [1, 2, 3]))?", option_a: "[1, 4, 9]", option_b: "[2, 4, 6]", option_c: "[1,2,3,1,2,3]", option_d: "[2, 2, 2]", correct_answer: "B" },
      { question: "Which statement is used to handle exceptions in Python?", option_a: "try-catch", option_b: "try-except", option_c: "do-catch", option_d: "try-finally", correct_answer: "B" },
      { question: "What does __init__ constructor do in Python?", option_a: "Destroys class instances", option_b: "Initializes a newly created object", option_c: "Imports packages", option_d: "Inherits a parent class", correct_answer: "B" },
      { question: "What is the output of 'abc'.upper()?", option_a: "abc", option_b: "Abc", option_c: "ABC", option_d: "Error", correct_answer: "C" }
    ],
    "Hard": [
      { question: "What is a decorator in Python?", option_a: "A class constructor", option_b: "A function extending behavior of another function", option_c: "A package manager", option_d: "A style template", correct_answer: "B" },
      { question: "What is the purpose of the 'yield' keyword in Python?", option_a: "To skip loop iterations", option_b: "To terminate execution", option_c: "To return a permanent value", option_d: "To suspend execution and return a generator value", correct_answer: "D" },
      { question: "Which describes Python's Global Interpreter Lock (GIL)?", option_a: "Multi-core scheduling", option_b: "Database lock manager", option_c: "Executes only one Python thread bytecode at a time", option_d: "Compiles Python code dynamically", correct_answer: "C" },
      { question: "Which module provides support for regular expressions?", option_a: "regex", option_b: "regexp", option_c: "re", option_d: "match", correct_answer: "C" },
      { question: "How do you specify arbitrary positional arguments?", option_a: "**kwargs", option_b: "*args", option_c: "args[]", option_d: "&args", correct_answer: "B" }
    ]
  },
  "SQL": {
    "Easy": [
      { question: "What does SQL stand for?", option_a: "Strong Query Language", option_b: "Structured Query Language", option_c: "Simple Query Language", option_d: "System Query Language", correct_answer: "B" },
      { question: "Which keyword retrieves data from a database?", option_a: "GET", option_b: "EXTRACT", option_c: "SELECT", option_d: "FETCH", correct_answer: "C" },
      { question: "Which database constraint ensures all column values are different?", option_a: "NOT NULL", option_b: "UNIQUE", option_c: "PRIMARY KEY", option_d: "FOREIGN KEY", correct_answer: "B" },
      { question: "Which SQL clause is used to filter records?", option_a: "HAVING", option_b: "GROUP BY", option_c: "WHERE", option_d: "ORDER BY", correct_answer: "C" },
      { question: "Which SQL command adds new data into a table?", option_a: "ADD RECORD", option_b: "INSERT INTO", option_c: "UPDATE", option_d: "CREATE", correct_answer: "B" }
    ],
    "Medium": [
      { question: "Which join returns matches in either left or right tables?", option_a: "INNER JOIN", option_b: "FULL OUTER JOIN", option_c: "LEFT JOIN", option_d: "RIGHT JOIN", correct_answer: "B" },
      { question: "How do you sort results in descending order?", option_a: "ORDER BY col DESC", option_b: "SORT BY col DESC", option_c: "ORDER BY col DOWN", option_d: "GROUP BY col DESC", correct_answer: "A" },
      { question: "What is the standard port for PostgreSQL?", option_a: "3306", option_b: "1521", option_c: "5432", option_d: "1433", correct_answer: "C" },
      { question: "Which aggregate function returns row counts?", option_a: "SUM()", option_b: "COUNT()", option_c: "AVG()", option_d: "TOTAL()", correct_answer: "B" },
      { question: "Which keyword filters duplicate select values?", option_a: "UNIQUE", option_b: "DISTINCT", option_c: "DIFFERENT", option_d: "SINGLE", correct_answer: "B" }
    ],
    "Hard": [
      { question: "What is the main difference between WHERE and HAVING?", option_a: "WHERE is for aggregates", option_b: "WHERE filters rows before grouping, HAVING filters groups", option_c: "No functional difference", option_d: "WHERE handles inserts", correct_answer: "B" },
      { question: "What is the purpose of an Index in SQL?", option_a: "Storage partitioning", option_b: "A performance tuning tool for faster lookups", option_c: "Integrity checking", option_d: "Table joining", correct_answer: "B" },
      { question: "Which normal form is satisfied with no repeating groups?", option_a: "1NF", option_b: "2NF", option_c: "3NF", option_d: "BCNF", correct_answer: "A" },
      { question: "What is high ACID standing in database transactions?", option_a: "Accuracy, Consistency, Isolation, Durability", option_b: "Atomicity, Consistency, Isolation, Durability", option_c: "Action, Commit, Index, Data", option_d: "Aggregation, Concurrency, Index, Durability", correct_answer: "B" },
      { question: "What does ROLLBACK do?", option_a: "Deletes current tables", option_b: "Reverts changes to last committed milestone", option_c: "Saves current values", option_d: "Recomputes index maps", correct_answer: "B" }
    ]
  },
  "DSA": {
    "Easy": [
      { question: "Which data structure is LIFO?", option_a: "Queue", option_b: "Stack", option_c: "Heap", option_d: "Linked List", correct_answer: "B" },
      { question: "What is search complexity in balanced BST average case?", option_a: "O(N)", option_b: "O(1)", option_c: "O(log N)", option_d: "O(N log N)", correct_answer: "C" },
      { question: "Which is a linear data structure?", option_a: "Tree", option_b: "Array", option_c: "Graph", option_d: "Heap", correct_answer: "B" },
      { question: "Dijkstra's is used to find:", option_a: "Minimum Spanning Tree", option_b: "Shortest Path in Weighted Graph", option_c: "Cycles", option_d: "Tree Heights", correct_answer: "B" },
      { question: "First element index in standard arrays is:", option_a: "-1", option_b: "1", option_c: "0", option_d: "None", correct_answer: "C" }
    ],
    "Medium": [
      { question: "What is Quick Sort worst-case time complexity?", option_a: "O(N log N)", option_b: "O(N^2)", option_c: "O(N)", option_d: "O(log N)", correct_answer: "B" },
      { question: "Which tree traversal order is Left, Root, Right?", option_a: "Pre-order", option_b: "Post-order", option_c: "In-order", option_d: "Level-order", correct_answer: "C" },
      { question: "Circular Queues are usually represented with:", option_a: "Linked Lists", option_b: "Modulo arithmetic on array indexes", option_c: "Binary Search Trees", option_d: "Pointers only", correct_answer: "B" },
      { question: "Which algorithm requires a sorted array?", option_a: "Linear Search", option_b: "Binary Search", option_c: "DFS", option_d: "BFS", correct_answer: "B" },
      { question: "A Hash Collision means:", option_a: "Out of memory", option_b: "Two keys hitting same hash value", option_c: "Key overriding", option_d: "Syntax compiler error", correct_answer: "B" }
    ],
    "Hard": [
      { question: "Time complexity to insert node at head in DLL is:", option_a: "O(N)", option_b: "O(1)", option_c: "O(log N)", option_d: "O(N^2)", correct_answer: "B" },
      { question: "Which structure is best for Breadth First Search?", option_a: "Stack", option_b: "Queue", option_c: "Max-Heap", option_d: "BST", correct_answer: "B" },
      { question: "What is distinct about a general tree and cyclic graphs?", option_a: "Trees have circles", option_b: "Trees use list arrays", option_c: "Trees are connected and acyclic", option_d: "Graphs have no points", correct_answer: "C" },
      { question: "Time complexity of Flores-Warshall path finding is:", option_a: "O(V^2)", option_b: "O(V^3)", option_c: "O(E log V)", option_d: "O(V * E)", correct_answer: "B" },
      { question: "Which tree is self-balancing?", option_a: "Binary Search Tree", option_b: "AVL Tree", option_c: "Heap", option_d: "Trie", correct_answer: "B" }
    ]
  },
  "Aptitude": {
    "Easy": [
      { question: "Car runs at 60 km/h. Distance in 1.5 hours?", option_a: "80 km", option_b: "90 km", option_c: "120 km", option_d: "100 km", correct_answer: "B" },
      { question: "What is 15% of 200?", option_a: "20", option_b: "30", option_c: "40", option_d: "15", correct_answer: "B" },
      { question: "A sum doubles in 10 years at simple interest. Rate?", option_a: "5%", option_b: "10%", option_c: "15%", option_d: "20%", correct_answer: "B" },
      { question: "Average of first prime values (2, 3, 5, 7, 11) is:", option_a: "4.2", option_b: "5.6", option_c: "6.8", option_d: "7.2", correct_answer: "D" },
      { question: "Ratio is 3:4. Sum is 70. Larger number?", option_a: "30", option_b: "40", option_c: "50", option_d: "35", correct_answer: "B" }
    ],
    "Medium": [
      { question: "150m train passes pole in 15 seconds. Speed in km/h?", option_a: "10 km/h", option_b: "36 km/h", option_c: "54 km/h", option_d: "45 km/h", correct_answer: "B" },
      { question: "Pipe A filling 20 mins, Pipe B 30 mins. Together?", option_a: "10 mins", option_b: "12 mins", option_c: "15 mins", option_d: "25 mins", correct_answer: "B" },
      { question: "Sells at $120. Profit is 20%. Cost Price?", option_a: "$90", option_b: "$100", option_c: "$110", option_d: "$95", correct_answer: "B" },
      { question: "Invests $12k, $15k, $18k. Profit $9000. B's share?", option_a: "$2400", option_b: "$3000", option_c: "$3600", option_d: "$3200", correct_answer: "B" },
      { question: "How many ways to write CAT?", option_a: "3", option_b: "6", option_c: "9", option_d: "12", correct_answer: "B" }
    ],
    "Hard": [
      { question: "Father age is 3x son. After 15 years, it will be 2x. Father's age?", option_a: "40 years", option_b: "45 years", option_c: "50 years", option_d: "35 years", correct_answer: "B" },
      { question: "40L container. 4L taken, added water. Repeat 2 times. Milk left?", option_a: "30 liters", option_b: "29.16 liters", option_c: "32.4 liters", option_d: "28 liters", correct_answer: "B" },
      { question: "Boat: upstream 40km in 8h, downstream 36km in 6h. Still speed?", option_a: "5 km/h", option_b: "5.5 km/h", option_c: "6 km/h", option_d: "4.5 km/h", correct_answer: "B" },
      { question: "Three coin tosses. Prob of getting at least 2 heads?", option_a: "1/4", option_b: "1/2", option_c: "3/8", option_d: "5/8", correct_answer: "B" },
      { question: "Value of: 12! / (10! * 2!)", option_a: "55", option_b: "66", option_c: "132", option_d: "60", correct_answer: "B" }
    ]
  },
  "Verbal Ability": {
    "Easy": [
      { question: "Antonym of ELEVATE is:", option_a: "Promote", option_b: "Lower", option_c: "Raise", option_d: "Heighten", correct_answer: "B" },
      { question: "Choose correct spelling:", option_a: "Recieve", option_b: "Receive", option_c: "Recive", option_d: "Riceive", correct_answer: "B" },
      { question: "She _______ her homework before going to bed.", option_a: "finish", option_b: "finished", option_c: "finishing", option_d: "is finish", correct_answer: "B" },
      { question: "Synonym of 'BRIEF' is:", option_a: "Long", option_b: "Short", option_c: "Clear", option_d: "Heavy", correct_answer: "B" },
      { question: "Plural of 'Child':", option_a: "Childs", option_b: "Children", option_c: "Childrens", option_d: "Childes", correct_answer: "B" }
    ],
    "Medium": [
      { question: "If it rains tomorrow, we _______ the outdoor matches.", option_a: "cancel", option_b: "will cancel", option_c: "cancelled", option_d: "would cancel", correct_answer: "B" },
      { question: "Kill two birds with one _______.", option_a: "bullet", option_b: "stone", option_c: "arrow", option_d: "hand", correct_answer: "B" },
      { question: "Word with positive connotation:", option_a: "Stubborn", option_b: "Resolute", option_c: "Obstinate", option_d: "Pigheaded", correct_answer: "B" },
      { question: "Synonym of 'ABUNDANT':", option_a: "Scarce", option_b: "Plentiful", option_c: "Rare", option_d: "Heavy", correct_answer: "B" },
      { question: "Antonym of 'OPTIMISTIC':", option_a: "Cheerful", option_b: "Pessimistic", option_c: "Hopeful", option_d: "Positive", correct_answer: "B" }
    ],
    "Hard": [
      { question: "Synonym of 'PRAGMATIC' is:", option_a: "Unrealistic", option_b: "Practical", option_c: "Idealistic", option_d: "Dreamy", correct_answer: "B" },
      { question: "Preposition: The manager was angry _______ him.", option_a: "on", option_b: "with", option_c: "at", option_d: "upon", correct_answer: "B" },
      { question: "Passive of: 'The chef cooked the meal.'", option_a: "The chef was cooking.", option_b: "The meal was cooked by the chef.", option_c: "Meal had cooked.", option_d: "Meal cooks.", correct_answer: "B" },
      { question: "Synonym of 'CANDID' is:", option_a: "Secretive", option_b: "Honest and Frank", option_c: "Sweet", option_d: "Tricky", correct_answer: "B" },
      { question: "Antonym of 'MITIGATE' is:", option_a: "Relieve", option_b: "Aggravate", option_c: "Lessen", option_d: "Soothe", correct_answer: "B" }
    ]
  }
};


// ==========================================
// CODE STRINGS TO DISPLAY IN LEARNING FILE VIEWER
// ==========================================
const FILE_CONTENTS: Record<string, string> = {
  "main.py": `import sys
from database import setup_database, get_random_questions

def clear_screen():
    """Prints empty lines to mimic a clean console view."""
    print("\\n" * 20)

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
    print("\\nChoose Topic:\\n")
    print("1. Python")
    print("2. SQL")
    print("3. DSA")
    print("4. Aptitude")
    print("5. Verbal Ability")
    choice = input("Select a topic (1-5): ").strip()
    topics = {"1": "Python", "2": "SQL", "3": "DSA", "4": "Aptitude", "5": "Verbal Ability"}
    return topics.get(choice, "Python")

def choose_difficulty():
    print("\\nChoose Difficulty Level:\\n")
    print("1. Easy")
    print("2. Medium")
    print("3. Hard")
    choice = input("Select difficulty (1-3): ").strip()
    difficulties = {"1": "Easy", "2": "Medium", "3": "Hard"}
    return difficulties.get(choice, "Easy")

def start_quiz():
    topic = choose_topic()
    difficulty = choose_difficulty()
    questions = get_random_questions(topic, difficulty, limit=5)
    
    correct, wrong = 0, 0
    for i, q in enumerate(questions, 1):
        print(f"\\nQuestion {i}: {q['question']}\\nA. {q['option_a']}\\nB. {q['option_b']}\\n...")
        ans = input("Enter answer: ").upper()
        if ans == q['correct_answer']:
            print("Correct!")
            correct += 1
        else:
            print(f"Wrong! Correct: {q['correct_answer']}")
            wrong += 1
            
    print(f"Finished! Score: {correct}/5")
    input("Press Enter to continue...")`,

  "database.py": `import sqlite3

def setup_database():
    conn = sqlite3.connect("quiz.db")
    cursor = conn.cursor()
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS questions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            topic TEXT, difficulty TEXT, question TEXT,
            option_a TEXT, option_b TEXT, option_c TEXT, option_d TEXT,
            correct_answer TEXT
        )
    """)
    # (Pre-populates question rows if empty...)
    conn.commit()
    conn.close()

def get_random_questions(topic, difficulty, limit=5):
    conn = sqlite3.connect("quiz.db")
    cursor = conn.cursor()
    cursor.execute("""
        SELECT question, option_a, option_b, option_c, option_d, correct_answer
        FROM questions WHERE topic=? AND difficulty=? ORDER BY RANDOM() LIMIT ?
    """, (topic, difficulty, limit))
    # ... returns formatted question list`,

  "README.md": `# Simple Terminal Quiz Application

A beginner-friendly command line interface (CLI) Quiz Application built using Python and SQLite.

## Project Structure
* \`main.py\`: CLI system menus, input logic, loops, and terminal scoring.
* \`database.py\`: SQLite initialization, auto-migration, and random question retrieval.
* \`quiz.db\`: Local relational database automatically created to house questions.

## Running the Quiz
Simply launch the application with:
\`\`\`bash
python main.py
\`\`\`

## Features
* **SQL Database Powered**: Stores questions with full relational integrity.
* **Topic Selections**: Python, SQL, DSA, Aptitude, and Verbal Ability!
* **Scalable Difficulty**: Mix easy, medium, and hard settings.
* **Score Summary**: Generates total questions, correct count, wrong count, and score.`
};


export default function App() {
  // Session details
  const [sessionId] = useState(() => "sess_" + Math.random().toString(36).substring(2, 9));
  
  // Terminal emulator log feeds
  const [terminalLines, setTerminalLines] = useState<string[]>([]);
  const [inputText, setInputText] = useState("");
  const [isLiveConnection, setIsLiveConnection] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<"connecting" | "live" | "simulated" | "closed">("connecting");
  const [hasPromptClipped, setHasPromptClipped] = useState(false);

  // Fallback simulator engine states
  const simulatorState = useRef<{
    step: "MAIN_MENU" | "TOPIC_MENU" | "DIFFICULTY_MENU" | "QUESTION_DISPLAY" | "WAIT_NEXT" | "SHOW_STATS";
    topic: string;
    difficulty: string;
    questionIndex: number;
    correctAnswers: number;
    wrongAnswers: number;
    selectedQuestions: FallbackQuestion[];
    currentAnswersLog: string[];
  }>({
    step: "MAIN_MENU",
    topic: "",
    difficulty: "",
    questionIndex: 0,
    correctAnswers: 0,
    wrongAnswers: 0,
    selectedQuestions: [],
    currentAnswersLog: []
  });

  // Reference for scrolling terminal viewport
  const terminalScrollRef = useRef<HTMLDivElement>(null);
  const inputFieldRef = useRef<HTMLInputElement>(null);

  // App workspace components
  const [currentView, setCurrentView] = useState<"terminal" | "files" | "schema">("terminal");
  const [selectedFile, setSelectedFile] = useState<string>("main.py");

  // SSE event source reference
  const sseRef = useRef<EventSource | null>(null);

  // Ensure terminal viewport scrolls down on output
  useEffect(() => {
    if (terminalScrollRef.current) {
      terminalScrollRef.current.scrollTop = terminalScrollRef.current.scrollHeight;
    }
  }, [terminalLines]);

  // Connect to live SSE terminal on mount
  useEffect(() => {
    connectLiveTerminal();
    
    return () => {
      disconnectLiveTerminal();
    };
  }, []);

  // Function to establish Server-Sent Events connection with python container process
  const connectLiveTerminal = () => {
    setConnectionStatus("connecting");
    disconnectLiveTerminal();

    // Start logs feed
    const welcome = [
      "============================================================",
      "             SMART QUIZ WORKSPACE CLIENT v1.0.0             ",
      "============================================================",
      "Initializing connection to full-stack container on Port 3000...",
      "Status: Spawning stateful Python 3 shell process...",
    ];
    setTerminalLines(welcome);

    const sseUrl = `/api/terminal/connect?sessionId=${sessionId}`;
    const sse = new EventSource(sseUrl);
    sseRef.current = sse;

    sse.onmessage = (event) => {
      // If we see keepalive comment, skip
      if (event.data === ": keepalive") return;

      // Handle raw system failures cleanly
      if (event.data.startsWith("[SYSTEM_ERROR]")) {
        setTerminalLines((prev) => [
          ...prev,
          "------------------------------------------------------------",
          "⚠ CONTAINER NOTIFICATION:",
          "Could not run live Python executable directly inside binary path.",
          "Launching pixel-perfect Client-Side Simulator fallback...",
          "------------------------------------------------------------",
        ]);
        activateClientFallbackSimulator();
        return;
      }

      try {
        const payload = JSON.parse(event.data);
        if (payload.type === "stdout" || payload.type === "stderr") {
          // Push output chunk and format it
          const cleanText = payload.text;
          appendTerminalOutput(cleanText);
        } else if (payload.type === "exit") {
          setTerminalLines((prev) => [
            ...prev,
            `\n[Process terminated with exit code ${payload.code}]`,
            "Auto-restart triggered..."
          ]);
          // Briefly wait and reconnect
          setTimeout(() => {
            connectLiveTerminal();
          }, 3000);
        }
      } catch (e) {
        // Fallback for non-json data
        appendTerminalOutput(event.data);
      }
    };

    sse.onerror = (err) => {
      console.warn("SSE connection interrupted. Activating simulated fallback...", err);
      activateClientFallbackSimulator();
    };
  };

  const disconnectLiveTerminal = () => {
    if (sseRef.current) {
      sseRef.current.close();
      sseRef.current = null;
    }
    // Call kill endpoint
    fetch("/api/terminal/kill", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId })
    }).catch(() => {});
  };

  // Setup simulated frontend python executable
  const activateClientFallbackSimulator = () => {
    setIsLiveConnection(false);
    setConnectionStatus("simulated");

    // Initialize Simulator State
    simulatorState.current = {
      step: "MAIN_MENU",
      topic: "",
      difficulty: "",
      questionIndex: 0,
      correctAnswers: 0,
      wrongAnswers: 0,
      selectedQuestions: [],
      currentAnswersLog: []
    };

    setTerminalLines([
      "============================================================",
      "        SMART QUIZ APP - STANDALONE EMULATION CLIENT        ",
      "============================================================",
      "Host binary fallback: RUNNING MOCK ENGINE (main.py + sqlite)",
      "Database status     : SEEDED 'quiz.db' WITH 75 QUESTIONS IN RAM",
      "------------------------------------------------------------",
      "",
      "================================"
    ]);

    // Append main menu intro text
    setTimeout(() => {
      setTerminalLines((prev) => [
        ...prev,
        "         SMART QUIZ APP         ",
        "================================",
        "1. Start Quiz",
        "2. Exit",
        "================================",
        ""
      ]);
      setHasPromptClipped(true);
    }, 400);
  };

  // Helper to split incoming strings on lines or keep chunks
  const appendTerminalOutput = (text: string) => {
    setConnectionStatus("live");
    setIsLiveConnection(true);
    
    // We want to combine and append
    setTerminalLines((prev) => {
      // Split stream chunks by newline to push individually
      const lines = text.split("\n");
      const updated = [...prev];
      
      // If the last line didn't end with a newline, we append to it
      // For simplified display we just push them
      lines.forEach((line) => {
        if (line.trim() !== "" || line === "") {
          updated.push(line);
        }
      });
      return updated;
    });
  };

  // Handles submitting inputs to standard-in (or client simulator execution)
  const handleTerminalSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const cleanInput = inputText.trim();
    setInputText("");

    if (connectionStatus === "live") {
      // Feed live server python process
      setTerminalLines((prev) => [...prev, `> ${cleanInput}`]);
      fetch("/api/terminal/input", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId, input: cleanInput })
      }).catch((err) => {
        setTerminalLines((prev) => [...prev, `[System write error: ${err.message}]`]);
      });
    } else {
      // Feed simulated client-side logic
      setTerminalLines((prev) => [...prev, `> ${cleanInput}`]);
      processSimulatorInput(cleanInput);
    }
  };

  // Fast select GUI action trigger helper
  const handleActionClick = (val: string) => {
    if (connectionStatus === "live") {
      setTerminalLines((prev) => [...prev, `> ${val}`]);
      fetch("/api/terminal/input", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId, input: val })
      });
    } else {
      setTerminalLines((prev) => [...prev, `> ${val}`]);
      processSimulatorInput(val);
    }
    
    // Auto refocus terminal input field
    setTimeout(() => {
      inputFieldRef.current?.focus();
    }, 100);
  };

  // Standalone state logic mimicking main.py and database.py exact feedback loop
  const processSimulatorInput = (input: string) => {
    const state = simulatorState.current;
    const append = (lines: string[]) => {
      setTerminalLines((prev) => [...prev, ...lines]);
    };

    if (state.step === "MAIN_MENU") {
      if (input === "1") {
        state.step = "TOPIC_MENU";
        append([
          "",
          "Choose Topic:",
          "",
          "1. Python",
          "2. SQL",
          "3. DSA",
          "4. Aptitude",
          "5. Verbal Ability",
          "--------------------------------",
          ""
        ]);
      } else if (input === "2") {
        append([
          "",
          "Thank you for playing the Smart Quiz App! Goodbye!",
          "[Simulated Process Terminated. Click 'Restart Session' to reboot]"
        ]);
      } else {
        append([
          "Invalid selection! Please enter 1 to Start Quiz or 2 to Exit.",
          ""
        ]);
      }
    } 
    
    else if (state.step === "TOPIC_MENU") {
      const topicMap: Record<string, string> = {
        "1": "Python",
        "2": "SQL",
        "3": "DSA",
        "4": "Aptitude",
        "5": "Verbal Ability"
      };
      
      const chosen = topicMap[input];
      if (chosen) {
        state.topic = chosen;
        state.step = "DIFFICULTY_MENU";
        append([
          "",
          "Choose Difficulty Level:",
          "",
          "1. Easy",
          "2. Medium",
          "3. Hard",
          "--------------------------------",
          ""
        ]);
      } else {
        append(["Invalid input! Please select a number from 1 to 5.", ""]);
      }
    } 
    
    else if (state.step === "DIFFICULTY_MENU") {
      const diffMap: Record<string, string> = {
        "1": "Easy",
        "2": "Medium",
        "3": "Hard"
      };
      const chosenDiff = diffMap[input];
      if (chosenDiff) {
        state.difficulty = chosenDiff;
        
        // Load random questions (shuffle them)
        const candidates = FALLBACK_QUESTIONS[state.topic]?.[state.difficulty] || [];
        // Clone and sort randomly
        const shuffled = [...candidates].sort(() => 0.5 - Math.random());
        // Take 5
        state.selectedQuestions = shuffled.slice(0, 5);
        state.questionIndex = 0;
        state.correctAnswers = 0;
        state.wrongAnswers = 0;
        
        append([
          "",
          `Fetching 5 random questions for ${state.topic} (${state.difficulty})...`,
          "",
          "--- Quiz Started! Best of Luck! ---",
        ]);
        
        // Print first question
        askQuestion(0);
      } else {
        append(["Invalid input! Please select 1, 2, or 3.", ""]);
      }
    } 
    
    else if (state.step === "QUESTION_DISPLAY") {
      const currentQuestion = state.selectedQuestions[state.questionIndex];
      const normalizedInput = input.toUpperCase().trim();
      
      if (["A", "B", "C", "D"].includes(normalizedInput)) {
        const correctAns = currentQuestion.correct_answer.toUpperCase();
        if (normalizedInput === correctAns) {
          state.correctAnswers += 1;
          append([
            "",
            "Correct!",
            "",
            "Press Enter to continue..."
          ]);
        } else {
          state.wrongAnswers += 1;
          const optKey = `option_${correctAns.toLowerCase()}` as "option_a" | "option_b" | "option_c" | "option_d";
          const correctText = currentQuestion[optKey];
          append([
            "",
            "Wrong!",
            `Correct Answer: ${correctAns}. ${correctText}`,
            "",
            "Press Enter to continue..."
          ]);
        }
        state.step = "WAIT_NEXT";
      } else {
        append(["Invalid response. Please enter only A, B, C, or D.", ""]);
      }
    } 
    
    else if (state.step === "WAIT_NEXT") {
      // Enter clicked
      state.questionIndex += 1;
      if (state.questionIndex < state.selectedQuestions.length) {
        askQuestion(state.questionIndex);
      } else {
        // Quiz is finished! Show score report
        const total = state.selectedQuestions.length;
        const pct = Math.round((state.correctAnswers / total) * 100);
        state.step = "SHOW_STATS";
        append([
          "",
          "================================",
          "         Quiz Finished          ",
          "================================",
          `Total Questions: ${total}`,
          `Correct Answers: ${state.correctAnswers}`,
          `Wrong Answers: ${state.wrongAnswers}`,
          `Score: ${pct}%`,
          "================================",
          "",
          "Press Enter to return to Main Menu..."
        ]);
      }
    } 
    
    else if (state.step === "SHOW_STATS") {
      // Enter clicked to return to menu
      state.step = "MAIN_MENU";
      append([
        "",
        "================================",
        "         SMART QUIZ APP         ",
        "================================",
        "1. Start Quiz",
        "2. Exit",
        "================================",
        ""
      ]);
    }
  };

  const askQuestion = (index: number) => {
    const state = simulatorState.current;
    const q = state.selectedQuestions[index];
    state.step = "QUESTION_DISPLAY";
    
    setTerminalLines((prev) => [
      ...prev,
      "",
      "--------------------------------",
      `Question ${index + 1} of ${state.selectedQuestions.length}:`,
      q.question,
      "",
      `A. ${q.option_a}`,
      `B. ${q.option_b}`,
      `C. ${q.option_c}`,
      `D. ${q.option_d}`,
      "--------------------------------",
      ""
    ]);
  };

  // Fully resets the process or starts alternative
  const handleRestartSession = () => {
    setTerminalLines([]);
    setInputText("");
    connectLiveTerminal();
  };

  return (
    <div className="min-h-screen bg-[#070a13] text-slate-100 flex flex-col font-sans selection:bg-emerald-500/30 selection:text-white" id="root-app">
      
      {/* HEADER DECK */}
      <header className="bg-slate-900/90 border-b-2 border-slate-800/90 px-6 py-5 flex flex-col lg:flex-row justify-between items-center gap-4 relative z-10" id="app-header">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-emerald-500 text-[#070a13] rounded-xl shadow-lg transform rotate-[-2deg] border border-emerald-400">
            <TerminalIcon className="w-6 h-6 stroke-[2.5]" id="header-icon" />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-black uppercase tracking-tight text-white flex flex-wrap items-center gap-2">
              Terminal Quiz App Workspace 
              <span className="text-[10px] font-mono font-bold bg-slate-800 text-emerald-400 px-2 py-0.5 rounded-md border border-slate-700 uppercase tracking-widest">
                Python v3 + SQLite
              </span>
            </h1>
            <p className="text-xs text-slate-400 font-medium tracking-wide">
              Interactive sandbox environment representing the Python & SQLite architecture
            </p>
          </div>
        </div>

        {/* CONNECTION PILOT */}
        <div className="flex items-center gap-3 bg-slate-950 p-2 rounded-xl border-2 border-slate-800 shadow-md" id="connection-widget">
          <div className="flex items-center gap-2.5 px-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                connectionStatus === "live" ? "bg-emerald-400" :
                connectionStatus === "simulated" ? "bg-amber-400" : "bg-sky-400"
              }`}></span>
              <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                connectionStatus === "live" ? "bg-emerald-500" :
                connectionStatus === "simulated" ? "bg-amber-500" : "bg-sky-500"
              }`}></span>
            </span>
            <span className="text-xs font-mono font-bold text-slate-200 capitalize tracking-wider">
              {connectionStatus === "live" ? "Live shell" : 
               connectionStatus === "simulated" ? "Offline sandbox" : "Connecting..."}
            </span>
          </div>

          <button 
            onClick={handleRestartSession}
            title="Reload Python Process"
            className="px-3.5 py-1.5 text-xs bg-slate-800 hover:bg-slate-700 active:bg-slate-900 text-white rounded-lg border border-slate-700 flex items-center gap-1.5 transition-all font-bold tracking-wider uppercase cursor-pointer"
            id="restart-session-btn"
          >
            <RefreshCw className="w-3.5 h-3.5 animate-spin-slow" />
            Restart
          </button>
        </div>
      </header>

      {/* CORE WORKSPACE PANEL */}
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden bg-[#070a13]" id="workspace-main">
        
        {/* LEFT COLUMN: ACTIVE TERMINAL DISPLAY (col-span-12 on Mobile, col-span-7 on Desktop) */}
        <section className="col-span-12 lg:col-span-7 flex flex-col border-r-2 border-slate-800/90 p-4 md:p-6" id="terminal-section">
          {/* VIEW SWITCHER TABS */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4" id="view-tabs">
            <span className="text-xs text-slate-400 font-mono flex items-center gap-2 uppercase tracking-widest font-extrabold">
              <Layers className="w-3.5 h-3.5 text-slate-500 stroke-[2.5]" />
              ACTIVE SANDBOX
            </span>

            <div className="flex gap-1.5 bg-slate-900/90 p-1 rounded-xl border-2 border-slate-800/80 shadow-inner w-full sm:w-auto">
              <button 
                onClick={() => setCurrentView("terminal")}
                className={`flex-1 sm:flex-initial px-4 py-2 text-xs rounded-lg transition-all font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer ${
                  currentView === "terminal" ? "bg-slate-800 text-emerald-400 shadow-md border border-slate-705" : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/30"
                }`}
                id="btn-view-terminal"
              >
                <TerminalIcon className="w-3.5 h-3.5" />
                Terminal
              </button>
              <button 
                onClick={() => setCurrentView("files")}
                className={`flex-1 sm:flex-initial px-4 py-2 text-xs rounded-lg transition-all font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer ${
                  currentView === "files" ? "bg-slate-800 text-emerald-400 shadow-md border border-slate-705" : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/30"
                }`}
                id="btn-view-files"
              >
                <FileCode className="w-3.5 h-3.5" />
                Explorer
              </button>
              <button 
                onClick={() => setCurrentView("schema")}
                className={`flex-1 sm:flex-initial px-4 py-2 text-xs rounded-lg transition-all font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer ${
                  currentView === "schema" ? "bg-slate-800 text-emerald-400 shadow-md border border-slate-705" : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/30"
                }`}
                id="btn-view-schema"
              >
                <Database className="w-3.5 h-3.5" />
                Schema
              </button>
            </div>
          </div>

          <div className="flex-1 flex flex-col min-h-[480px] bg-slate-950 border-2 border-slate-800/90 rounded-2xl overflow-hidden shadow-2xl relative" id="console-carrier">
            <AnimatePresence mode="wait">
              
              {/* TERMINAL TAB VIEW */}
              {currentView === "terminal" && (
                <motion.div 
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="flex-1 flex flex-col overflow-hidden"
                  key="terminal-view"
                >
                  {/* TERMINAL HEADER RAIL */}
                  <div className="bg-slate-900 px-4 py-3 border-b-2 border-slate-800/90 flex justify-between items-center select-none">
                    <div className="flex items-center gap-2">
                       <span className="w-3 h-3 rounded-full bg-rose-500 border border-rose-600"></span>
                       <span className="w-3 h-3 rounded-full bg-amber-500 border border-amber-600"></span>
                       <span className="w-3 h-3 rounded-full bg-emerald-500 border border-emerald-600"></span>
                       <span className="ml-2 font-mono text-xs text-slate-300 font-bold tracking-tight">python3 main.py</span>
                    </div>
                    <span className="text-[10px] bg-slate-950 text-slate-400 font-mono font-bold px-2 py-0.5 rounded border border-slate-800 uppercase tracking-widest">
                      sqlite3: quiz.db
                    </span>
                  </div>

                  {/* SCROLLING TERMINAL PORT */}
                  <div 
                    ref={terminalScrollRef}
                    className="flex-1 p-5 md:p-6 overflow-y-auto font-mono text-xs leading-relaxed text-emerald-300 md:text-sm selection:bg-emerald-500/20 selection:text-white"
                    id="terminal-viewport"
                    style={{ background: "radial-gradient(circle at 50% 50%, #101524 0%, #070a12 100%)" }}
                  >
                    <div className="space-y-1.5 max-w-full break-all">
                      {terminalLines.map((line, idx) => {
                        // Color styling depending on response tags
                        let colorClass = "text-emerald-400";
                        if (line.includes("Wrong!") || line.includes("[SYSTEM_ERROR]")) {
                          colorClass = "text-rose-400 font-semibold";
                        } else if (line.includes("Correct!")) {
                          colorClass = "text-emerald-300 font-bold bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-800/30 inline-block";
                        } else if (line.includes("Question")) {
                          colorClass = "text-sky-300 font-semibold border-l-2 border-sky-400 pl-2 py-0.5";
                        } else if (line.startsWith("===") || line.startsWith("---")) {
                          colorClass = "text-slate-500 font-light";
                        } else if (line.startsWith(">")) {
                          colorClass = "text-yellow-300 font-medium";
                        } else if (line.includes("Quiz Finished") || line.includes("SMART QUIZ APP")) {
                          colorClass = "text-white font-bold text-center tracking-wide py-1 border-y border-dashed border-slate-700 my-2";
                        }

                        return (
                          <div key={idx} className={`${colorClass} whitespace-pre-wrap leading-relaxed`}>
                            {line}
                          </div>
                        );
                      })}
                      
                      {/* FLASHING CARET AND USER INPUT LINE */}
                      <form onSubmit={handleTerminalSubmit} className="flex items-center text-yellow-300 pt-1" id="cli-input-form">
                        <span className="mr-2 font-bold select-none">&gt;</span>
                        <input
                          ref={inputFieldRef}
                          type="text"
                          value={inputText}
                          onChange={(e) => setInputText(e.target.value)}
                          placeholder="Select menu choice or option letter..."
                          className="flex-1 bg-transparent border-none outline-none text-yellow-300 placeholder-slate-600 focus:ring-0 font-mono text-xs md:text-sm auto-off"
                          autoFocus
                          id="cli-input-field"
                          autoComplete="off"
                        />
                        <span className="w-1.5 h-4 bg-yellow-300 caret-blink ml-1"></span>
                      </form>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* METADATA FILE INSPECTOR VIEW */}
              {currentView === "files" && (
                <motion.div 
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="flex-1 flex flex-col overflow-hidden bg-slate-900"
                  key="files-view"
                >
                  <div className="flex border-b border-slate-800 bg-slate-950 overflow-x-auto">
                    {Object.keys(FILE_CONTENTS).map((fileName) => (
                      <button
                        key={fileName}
                        onClick={() => setSelectedFile(fileName)}
                        className={`flex items-center gap-1.5 px-4 py-3 text-xs font-mono font-medium transition-colors border-r border-slate-800 ${
                          selectedFile === fileName 
                            ? "bg-slate-900 text-emerald-400 border-b-2 border-b-emerald-400" 
                            : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/60"
                        }`}
                      >
                        <FileCode className="w-3.5 h-3.5 text-slate-500" />
                        {fileName}
                      </button>
                    ))}
                  </div>
                  
                  <div className="flex-1 p-4 overflow-y-auto font-mono text-xs leading-relaxed text-slate-300 select-all" id="code-box">
                    <pre className="p-4 bg-slate-950 rounded-lg border border-slate-800/80 overflow-x-auto">
                      <code>{FILE_CONTENTS[selectedFile]}</code>
                    </pre>
                  </div>
                </motion.div>
              )}

              {/* SQLITE DATABASES SCHEMA ANALYSIS VIEW */}
              {currentView === "schema" && (
                <motion.div 
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="flex-1 p-5 overflow-y-auto bg-slate-900 text-slate-300"
                  key="schema-view"
                >
                  <div className="mb-6">
                    <h3 className="text-white font-bold flex items-center gap-2 text-sm uppercase tracking-wide">
                      <Database className="w-4 h-4 text-emerald-400" />
                      quiz.db SQLite Schema Design
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Relational database initialized by database.py to maintain structured learning evaluation items.
                    </p>
                  </div>

                  <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 font-mono text-xs mb-6">
                    <div className="text-blue-400 mb-2">// SQLite CREATE TABLE schema definition:</div>
                    <pre className="text-emerald-400 whitespace-pre-wrap leading-relaxed">
{`CREATE TABLE questions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    topic TEXT NOT NULL,
    difficulty TEXT NOT NULL,
    question TEXT NOT NULL,
    option_a TEXT NOT NULL,
    option_b TEXT NOT NULL,
    option_c TEXT NOT NULL,
    option_d TEXT NOT NULL,
    correct_answer TEXT NOT NULL
);`}
                    </pre>
                  </div>

                  <h4 className="text-white text-xs font-bold uppercase mb-3 flex items-center gap-1.5 tracking-wider">
                    <Layers className="w-3.5 h-3.5 text-stone-400" />
                    Schema Columns Reference
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3" id="schema-table-mock">
                    <div className="bg-slate-950/60 p-3 rounded border border-slate-800/65">
                      <div className="text-slate-200 font-mono font-semibold text-[13px]">id</div>
                      <div className="text-slate-400 text-xs mt-1">INTEGER - Auto-incrementing primary identifier.</div>
                    </div>
                    <div className="bg-slate-950/60 p-3 rounded border border-slate-800/65">
                      <div className="text-slate-200 font-mono font-semibold text-[13px]">topic</div>
                      <div className="text-slate-400 text-xs mt-1">TEXT - One of 5 categories: Python, SQL, DSA, etc.</div>
                    </div>
                    <div className="bg-slate-950/60 p-3 rounded border border-slate-800/65">
                      <div className="text-slate-200 font-mono font-semibold text-[13px]">difficulty</div>
                      <div className="text-slate-400 text-xs mt-1">TEXT - Evaluation bounds (Easy, Medium, Hard).</div>
                    </div>
                    <div className="bg-slate-950/60 p-3 rounded border border-slate-800/65">
                      <div className="text-slate-200 font-mono font-semibold text-[13px]">correct_answer</div>
                      <div className="text-slate-400 text-xs mt-1">TEXT - Match key options. One of: A, B, C, or D.</div>
                    </div>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>
        </section>

        {/* RIGHT COLUMN: ACTION DECK PANEL AND CONTROLS (col-span-12 on Mobile, col-span-5 on Desktop) */}
        <section className="col-span-12 lg:col-span-5 flex flex-col p-4 md:p-6 space-y-6" id="dashboard-actions">
          
          {/* INTERACTIVE CONTROLS HUD */}
          <div className="bg-slate-900/40 border-2 border-slate-800/90 rounded-2xl p-5 shadow-lg backdrop-blur-sm" id="actions-hud">
            <h2 className="text-base font-black uppercase tracking-wider text-white mb-2.5 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-400 stroke-[2.5]" />
              INPUT CONTROLLER
            </h2>
            <p className="text-xs text-slate-400 mb-5 leading-relaxed font-medium">
              Don't want to type into the terminal? Tap the buttons below to automatically input option choices directly into the python prompt!
            </p>

            {/* BUTTON CONTROLS */}
            <div className="space-y-4" id="controller-deck">
              <div>
                <label className="block text-[10px] font-black font-mono text-slate-400 uppercase tracking-widest mb-2">Quiz Menu Actions</label>
                <div className="flex flex-wrap gap-2">
                  <button 
                    onClick={() => handleActionClick("1")}
                    className="px-4 py-2.5 bg-slate-900 border-2 border-slate-800 hover:border-slate-700 hover:bg-slate-800 active:bg-slate-950 text-white rounded-lg text-xs font-mono font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-md transform hover:-translate-y-0.5"
                  >
                    <Play className="w-3.5 h-3.5 text-emerald-400 stroke-[2.5]" />
                    [1] Start Quiz
                  </button>
                  <button 
                    onClick={() => handleActionClick("2")}
                    className="px-4 py-2.5 bg-slate-900 border-2 border-slate-800 hover:border-slate-700 hover:bg-slate-800 active:bg-slate-950 text-white rounded-lg text-xs font-mono font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-md transform hover:-translate-y-0.5"
                  >
                    <Info className="w-3.5 h-3.5 text-rose-400 stroke-[2.5]" />
                    [2] Exit
                  </button>
                  <button 
                    onClick={() => handleActionClick("")}
                    className="px-4 py-2.5 bg-slate-900 border-2 border-slate-800 hover:border-slate-700 hover:bg-slate-800 active:bg-slate-950 text-slate-300 hover:text-white rounded-lg text-xs font-mono font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-md transform hover:-translate-y-0.5"
                  >
                    [Enter] Confirm
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black font-mono text-slate-400 uppercase tracking-widest mb-2">Topic Selection Nodes</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {[
                    { num: "1", label: "Python" },
                    { num: "2", label: "SQL" },
                    { num: "3", label: "DSA" },
                    { num: "4", label: "Aptitude" },
                    { num: "5", label: "Verbal" }
                  ].map((tp) => (
                    <button 
                      key={tp.num}
                      onClick={() => handleActionClick(tp.num)}
                      className="px-3.5 py-2 bg-slate-900/80 hover:bg-slate-800 border-2 border-slate-800 hover:border-slate-700 rounded-lg text-left text-xs font-mono font-bold transition-all flex justify-between items-center group cursor-pointer hover:text-emerald-400"
                    >
                      <span>{tp.num}. {tp.label}</span>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-emerald-400" />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black font-mono text-slate-400 uppercase tracking-widest mb-2">Difficulty Selection</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { num: "1", label: "Easy", color: "text-emerald-400" },
                    { num: "2", label: "Medium", color: "text-amber-400" },
                    { num: "3", label: "Hard", color: "text-rose-400" }
                  ].map((diff) => (
                    <button
                      key={diff.num}
                      onClick={() => handleActionClick(diff.num)}
                      className="py-2 bg-slate-900/80 hover:bg-slate-800 border-2 border-slate-800 hover:border-slate-700 rounded-lg text-center text-xs font-mono font-bold transition-all cursor-pointer"
                    >
                      <span className={diff.color}>{diff.num}. {diff.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black font-mono text-slate-400 uppercase tracking-widest mb-2">Choose Answer option</label>
                <div className="grid grid-cols-4 gap-2">
                  {["A", "B", "C", "D"].map((opt) => (
                    <button
                      key={opt}
                      onClick={() => handleActionClick(opt)}
                      className="py-3.5 bg-emerald-500/5 hover:bg-emerald-500/15 active:bg-slate-950 border-2 border-emerald-500/20 hover:border-emerald-500/60 text-emerald-400 rounded-xl text-center text-base font-black font-mono transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer shadow-md"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* SIMPLIFIED STUDY CARDS FOR BEGINNERS */}
          <div className="bg-slate-900/40 border-2 border-slate-800/90 rounded-2xl p-5 flex-1 flex flex-col justify-between backdrop-blur-sm" id="learning-deck">
            <div>
              <h3 className="text-sm font-black uppercase tracking-wider text-white mb-2 ml-1">
                Beginner Starter Kit Guide
              </h3>
              <p className="text-xs text-slate-400 mb-4 leading-relaxed font-medium">
                Learn how this SQLite-backed Python quiz functions locally in your environment. Here are the core conceptual constructs:
              </p>

              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="w-6 h-6 rounded-lg bg-emerald-500/10 border-2 border-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5 text-xs font-mono font-black">1</div>
                  <div className="text-xs leading-relaxed font-medium">
                    <strong className="text-slate-200 font-bold font-sans">The SQLite Database (`quiz.db`)</strong>: A single local file that stores all the question rows securely under tabular column schemes.
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="w-6 h-6 rounded-lg bg-amber-500/10 border-2 border-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 mt-0.5 text-xs font-mono font-black">2</div>
                  <div className="text-xs leading-relaxed font-medium">
                    <strong className="text-slate-200 font-bold font-sans">The Database Script (`database.py`)</strong>: Harnesses Python's built-in `sqlite3` driver. It runs migration schemas and fetches questions randomly using standard query logic: `ORDER BY RANDOM() LIMIT 5`.
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="w-6 h-6 rounded-lg bg-sky-500/10 border-2 border-sky-500/20 text-sky-400 flex items-center justify-center shrink-0 mt-0.5 text-xs font-mono font-black">3</div>
                  <div className="text-xs leading-relaxed font-medium">
                    <strong className="text-slate-200 font-bold font-sans">The CLI Driver (`main.py`)</strong>: Standard command-line loop structure. Uses python's native `input()` to poll menu selections and matches responses in memory.
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t-2 border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500 font-mono font-bold tracking-tight">
              <span>DB Location: ./quiz.db</span>
              <span>Primary Driver: ./main.py</span>
            </div>
          </div>

        </section>
      </main>

      {/* FIXED FOOTER BAR */}
      <footer className="bg-slate-900 border-t border-slate-800 py-3.5 px-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-slate-400 text-center select-none" id="workspace-footer">
        <div>
          Created exactly 4 requested files: <code className="text-emerald-400 font-mono uppercase text-[10px] bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800">main.py</code>, <code className="text-emerald-400 font-mono uppercase text-[10px] bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800">database.py</code>, <code className="text-emerald-400 font-mono uppercase text-[10px] bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800">quiz.db</code>, and <code className="text-emerald-400 font-mono uppercase text-[10px] bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800">README.md</code>.
        </div>
        <div>
          Press <kbd className="bg-slate-950 border border-slate-800 px-1 py-0.5 rounded font-mono text-[10px]">Enter</kbd> to submit terminal selections.
        </div>
      </footer>

    </div>
  );
}
