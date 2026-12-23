import type { PublicRoadmap } from "../types";

export const pythonBasicsRoadmap: PublicRoadmap = {
  slug: "python-basics",
  kind: "skill",
  group: "Web and software",
  interests: ["Programming", "Data Analytics", "Engineering and Technical Skills"],
  title: "Python basics",
  bangla: "পাইথনের শুরু",
  audience:
    "For people who want to write their first programs, automate boring computer tasks or prepare for data work.",
  summary:
    "Installing Python and writing small programs, then lists, dictionaries, functions and debugging, then scripts that read files and use packages, ending with a script that summarises a shop's sales file.",
  prerequisites: "Comfort using a computer, installing software and typing; school-level maths is enough.",
  outcomes: [
    "Write and run Python programs from an editor and the terminal",
    "Use variables, conditions, loops, lists, dictionaries and functions to solve small problems",
    "Read error messages and fix your own bugs",
    "Read and write CSV and JSON files and install packages in a virtual environment",
  ],
  tools: ["Python 3", "VS Code with the Python extension", "Terminal or Command Prompt", "pip"],
  software: [
    { name: "Python", stage: "start", free: true, use: "The language itself" },
    { name: "Visual Studio Code", stage: "start", free: true, use: "Writing and running code" },
    { name: "Google Colab", stage: "start", free: true, use: "Python in the browser, no install" },
    { name: "Jupyter Notebook", stage: "grow", free: true, use: "Mixing code, notes and charts" },
    { name: "pandas", stage: "grow", free: true, use: "Working with tables of data" },
    { name: "PyCharm", stage: "pro", free: true, use: "Full Python editor for bigger projects" },
  ],
  sections: [
    {
      id: "py-start",
      title: "First steps",
      summary: "Set up Python and learn the building blocks every program uses.",
      topics: [
        {
          id: "py-setup",
          title: "Installing and running Python",
          summary:
            "Installing Python, running code in the interactive shell and running script files from VS Code and the terminal. Every later topic depends on a working setup.",
          duration: "2 hours",
          level: "core",
          concepts: [
            "Installing Python 3",
            "Interactive shell versus script files",
            "Running a script from the terminal",
            "VS Code Python extension",
          ],
          checks: [
            "Check your Python version from the terminal",
            "Write a .py file and run it from VS Code and from the terminal",
            "Explain the difference between the shell prompt and a saved script",
          ],
          resources: [
            { title: "Python.org: Python for beginners", url: "https://www.python.org/about/gettingstarted/", kind: "Docs" },
            { title: "VS Code: Getting started with Python", url: "https://code.visualstudio.com/docs/python/python-tutorial", kind: "Docs" },
            { title: "Python tutorial: Using the Python interpreter", url: "https://docs.python.org/3/tutorial/interpreter.html", kind: "Docs" },
          ],
        },
        {
          id: "py-values",
          title: "Variables, numbers and text",
          summary:
            "Storing values, doing arithmetic and working with strings, including input and formatted output. These are the raw materials of every program.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Variables and assignment",
            "int, float, str and bool",
            "String methods and f-strings",
            "input() and type conversion",
          ],
          checks: [
            "Write a program that asks for a price and quantity and prints the total",
            "Format a number as money with two decimal places",
            "Fix a bug caused by adding a string to a number",
          ],
          resources: [
            { title: "Python tutorial: An informal introduction", url: "https://docs.python.org/3/tutorial/introduction.html", kind: "Docs" },
            { title: "Kaggle Learn: Python", url: "https://www.kaggle.com/learn/python", kind: "Course" },
          ],
        },
        {
          id: "py-control",
          title: "Conditions and loops",
          summary:
            "if, elif and else for decisions, and for and while loops for repetition. With these you can process a whole list of orders instead of one.",
          duration: "6 hours",
          level: "core",
          concepts: [
            "Comparison and logical operators",
            "if, elif, else",
            "for loops and range()",
            "while loops and break",
          ],
          checks: [
            "Write a program that gives a discount only above a set amount",
            "Loop over numbers 1 to 100 and print only those that meet a condition",
            "Stop a loop safely when the user types \"quit\"",
          ],
          resources: [
            { title: "Python tutorial: More control flow tools", url: "https://docs.python.org/3/tutorial/controlflow.html", kind: "Docs" },
            {
              title: "freeCodeCamp: Scientific computing with Python",
              url: "https://www.freecodecamp.org/learn/scientific-computing-with-python",
              kind: "Course",
            },
          ],
        },
      ],
      project: {
        title: "Mobile recharge calculator",
        brief: "Write a small program that asks for amounts, adds them up and warns when a budget is passed.",
        deliverables: ["Working script", "Three test runs with different inputs", "Comment above each part saying what it does"],
        duration: "1 week",
      },
    },
    {
      id: "py-blocks",
      title: "Building blocks",
      summary: "Organise data and code so programs stay readable as they grow.",
      topics: [
        {
          id: "py-collections",
          title: "Lists and dictionaries",
          summary:
            "Storing many values in lists and labelled values in dictionaries. Most real data, such as a list of products with prices, fits in these two shapes.",
          duration: "6 hours",
          level: "core",
          concepts: [
            "Lists, indexing and slicing",
            "Adding, removing and sorting",
            "Dictionaries and keys",
            "Looping over lists and dictionaries",
            "Tuples and sets, briefly",
          ],
          checks: [
            "Store products and prices in a dictionary and print a price list",
            "Find the largest and smallest value in a list without built-in max or min, then with them",
            "Count how many times each word appears in a sentence",
          ],
          resources: [
            { title: "Python tutorial: Data structures", url: "https://docs.python.org/3/tutorial/datastructures.html", kind: "Docs" },
            { title: "Kaggle Learn: Python", url: "https://www.kaggle.com/learn/python", kind: "Course" },
          ],
        },
        {
          id: "py-functions",
          title: "Functions and modules",
          summary:
            "Writing functions with parameters and return values, and splitting code across files. Functions let you reuse and test logic instead of copying it.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "def, parameters and return",
            "Default arguments",
            "Scope",
            "Importing modules",
            "The standard library",
          ],
          checks: [
            "Write a function that calculates a bill total with optional VAT and discount",
            "Move helper functions into a separate file and import them",
            "Use a standard library module such as datetime or random",
          ],
          resources: [
            { title: "Python tutorial: Defining functions", url: "https://docs.python.org/3/tutorial/controlflow.html", kind: "Docs" },
            { title: "Python tutorial: Modules", url: "https://docs.python.org/3/tutorial/modules.html", kind: "Docs" },
            { title: "CS50's Introduction to Programming with Python", url: "https://cs50.harvard.edu/python/", kind: "Course" },
          ],
        },
        {
          id: "py-errors",
          title: "Errors and debugging",
          summary:
            "Reading tracebacks, using print and the debugger, and handling expected errors with try and except. Fixing bugs is most of a programmer's day.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Reading a traceback",
            "Syntax errors versus runtime errors",
            "try, except and else",
            "Using the VS Code debugger",
          ],
          checks: [
            "Read a traceback and point to the line and cause of the error",
            "Handle bad user input without the program crashing",
            "Step through a loop with the debugger and watch a variable change",
          ],
          resources: [
            { title: "Python tutorial: Errors and exceptions", url: "https://docs.python.org/3/tutorial/errors.html", kind: "Docs" },
            { title: "VS Code: Getting started with Python", url: "https://code.visualstudio.com/docs/python/python-tutorial", kind: "Docs" },
          ],
        },
      ],
      project: {
        title: "Phone book in the terminal",
        brief: "Build a small contact book that can add, find and list sample contacts, and doesn't crash on wrong input.",
        deliverables: ["Script split into functions", "Clear messages for wrong input", "Note on one bug you found and fixed"],
        duration: "1 week",
      },
    },
    {
      id: "py-scripts",
      title: "Useful scripts",
      summary: "Work with files and packages to automate real tasks.",
      topics: [
        {
          id: "py-files",
          title: "Files, CSV and JSON",
          summary:
            "Reading and writing text, CSV and JSON files. Many office tasks are really \"read a file, change it, save a new one\".",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Opening files with with",
            "The csv module",
            "The json module",
            "File paths with pathlib",
          ],
          checks: [
            "Read a CSV of orders and print the total per customer",
            "Write cleaned results to a new CSV file",
            "Load settings from a JSON file",
          ],
          resources: [
            { title: "Python tutorial: Input and output", url: "https://docs.python.org/3/tutorial/inputoutput.html", kind: "Docs" },
            { title: "Python docs: csv module", url: "https://docs.python.org/3/library/csv.html", kind: "Docs" },
            { title: "Automate the Boring Stuff with Python (free online book)", url: "https://automatetheboringstuff.com/", kind: "Book" },
          ],
        },
        {
          id: "py-packages",
          title: "Packages and virtual environments",
          summary:
            "Installing packages with pip inside a virtual environment, and calling a web API with requests. This keeps projects separate and lets you use other people's tested code.",
          duration: "3 hours",
          level: "recommended",
          concepts: [
            "pip install",
            "venv",
            "requirements.txt",
            "Calling a web API with requests",
          ],
          checks: [
            "Create a virtual environment and install a package into it",
            "Write a requirements.txt someone else can use to set up your project",
            "Fetch JSON from a public API and print one field",
          ],
          resources: [
            { title: "Python tutorial: Virtual environments and packages", url: "https://docs.python.org/3/tutorial/venv.html", kind: "Docs" },
            { title: "Python Packaging User Guide: Installing packages", url: "https://packaging.python.org/en/latest/tutorials/installing-packages/", kind: "Docs" },
            { title: "Requests: Quickstart", url: "https://requests.readthedocs.io/en/latest/user/quickstart/", kind: "Docs" },
          ],
        },
        {
          id: "py-pandas",
          title: "A first look at pandas",
          summary:
            "Loading a CSV into a table, filtering rows and grouping totals with pandas. It is the next step if you want to move into data analysis.",
          duration: "4 hours",
          level: "optional",
          concepts: [
            "DataFrame and Series",
            "read_csv",
            "Filtering rows",
            "groupby and sum",
          ],
          checks: [
            "Load a CSV into a DataFrame and show the first rows",
            "Filter to one month's orders",
            "Group sales by product and sort by total",
          ],
          resources: [
            { title: "pandas: 10 minutes to pandas", url: "https://pandas.pydata.org/docs/user_guide/10min.html", kind: "Docs" },
            { title: "Kaggle Learn: Pandas", url: "https://www.kaggle.com/learn/pandas", kind: "Course" },
          ],
        },
      ],
      project: {
        title: "Monthly sales summary script for a pharmacy",
        brief:
          "A small pharmacy exports its sales as a CSV file each month and adds it up by hand. Write a Python script that reads the file and produces a short summary. Make up a mock CSV with at least 200 rows and label it as mock data.",
        deliverables: [
          "A mock sales CSV with date, item, quantity and price columns",
          "A script that prints total sales, the top ten items and sales per week",
          "Handling for bad rows (missing or non-numeric values) with a count of rows skipped",
          "A summary CSV written to a new file",
          "A README explaining how to set up the environment and run the script",
        ],
        duration: "1 week",
      },
    },
  ],
};
