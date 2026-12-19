import type { PublicRoadmap } from "./types";

export const dataAiRoadmap: PublicRoadmap = {
  slug: "data-ai",
  group: "Data and AI",
  kind: "role",
  interests: ["Data Analytics", "Research", "AI Tools"],
  title: "Data and AI engineer",
  bangla: "ডেটা ও এআই",
  audience:
    "For people who want to turn a shop's sales sheets, an NGO's survey data or a pile of customer messages into decisions and working features.",
  summary:
    "Python, data cleaning, analytics SQL, statistics, classic machine learning, Bangla text and LLM apps, then shipping a model behind an API and explaining the results to a business owner who has never seen a confusion matrix.",
  prerequisites:
    "Comfortable with spreadsheets and school-level maths, and able to install software on your own laptop; no prior programming needed.",
  outcomes: [
    "Clean and combine messy business data from Excel, Google Sheets and CSV exports into one reliable table.",
    "Answer business questions with SQL and pandas, and present them in charts and a simple dashboard.",
    "Train, evaluate and explain a scikit-learn model with a metric chosen for the client's real cost of mistakes.",
    "Build an LLM or text-classification feature that handles Bangla and Banglish, with a test set that measures its quality.",
    "Ship a model as a Dockerised FastAPI service and hand it over with a plain-language report.",
  ],
  tools: [
    "Python 3 with venv and pip",
    "Jupyter Notebook or JupyterLab",
    "pandas, NumPy and scikit-learn",
    "matplotlib and seaborn",
    "SQLite or PostgreSQL",
    "Git and GitHub",
    "FastAPI",
    "Docker",
  ],
  software: [
    { name: "Google Sheets or Excel", stage: "start", free: true, phone: true, use: "First look at data" },
    { name: "Python and pandas", stage: "start", free: true, use: "Cleaning and analysing data" },
    { name: "Google Colab", stage: "start", free: true, use: "Notebooks in the browser" },
    { name: "SQL", stage: "grow", free: true, use: "Asking questions of databases" },
    { name: "Power BI or Looker Studio", stage: "grow", free: true, use: "Dashboards" },
    { name: "scikit-learn", stage: "grow", free: true, use: "Classic machine learning" },
    { name: "PyTorch", stage: "pro", free: true, use: "Deep learning models" },
  ],
  sections: [
    {
      id: "ai-python",
      title: "Python and a working setup",
      summary:
        "The language the field runs on, plus the environment, notebook and version-control habits that keep your work reproducible.",
      topics: [
        {
          id: "ai-py",
          title: "Python fundamentals",
          summary:
            "Variables, data types, control flow, functions and comprehensions. Every later tool in this track is a Python library, so gaps here slow everything down.",
          duration: "16 hours",
          level: "core",
          concepts: [
            "Strings, numbers, lists and dictionaries",
            "if, for and while",
            "Functions and arguments",
            "List and dict comprehensions",
            "Reading and writing files",
            "Exceptions and tracebacks",
          ],
          checks: [
            "Write a function that reads a CSV of orders and returns total sales per customer using only the standard library.",
            "Read a traceback and find the line and cause of the error.",
            "Turn a loop that builds a list into a comprehension and explain when not to.",
          ],
          resources: [
            { title: "The Python tutorial", url: "https://docs.python.org/3/tutorial/", kind: "Docs" },
            { title: "Kaggle Learn: Python", url: "https://www.kaggle.com/learn/python", kind: "Course" },
          ],
        },
        {
          id: "ai-env",
          title: "Environments and packages",
          summary:
            "Virtual environments and pinned dependencies so a project runs the same on your laptop, a reviewer's laptop and a server.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "venv",
            "pip install and requirements.txt",
            "Pinning versions",
            "Python version differences",
            "Running scripts from the terminal",
          ],
          checks: [
            "Create a fresh virtual environment, install a project's requirements and run it.",
            "Explain why two people get different results from the same code with different package versions.",
          ],
          resources: [
            {
              title: "Python tutorial: virtual environments and packages",
              url: "https://docs.python.org/3/tutorial/venv.html",
              kind: "Docs",
            },
            { title: "venv module reference", url: "https://docs.python.org/3/library/venv.html", kind: "Docs" },
          ],
        },
        {
          id: "ai-jupyter",
          title: "Jupyter notebooks",
          summary:
            "Interactive notebooks for exploring data and showing work. Clients and reviewers often read your notebook before your code.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Cells and kernels",
            "Markdown cells for explanation",
            "Restart and run all",
            "Hidden state and execution order",
            "Moving stable code into .py files",
          ],
          checks: [
            "Produce a notebook that runs top to bottom after a kernel restart without errors.",
            "Explain a finding in a markdown cell that a non-programmer can follow.",
          ],
          resources: [
            { title: "Project Jupyter", url: "https://jupyter.org", kind: "Docs" },
            { title: "Jupyter documentation", url: "https://docs.jupyter.org/en/latest/", kind: "Docs" },
          ],
        },
        {
          id: "ai-numpy",
          title: "NumPy basics",
          summary:
            "Arrays and vectorised operations. pandas and scikit-learn are built on NumPy, and its error messages show up everywhere.",
          duration: "5 hours",
          level: "recommended",
          concepts: [
            "Arrays and dtypes",
            "Shape and reshaping",
            "Vectorised arithmetic",
            "Boolean masks",
            "Broadcasting",
          ],
          checks: [
            "Replace a Python loop over prices with a single vectorised expression.",
            "Read a shape mismatch error and fix the array dimensions.",
          ],
          resources: [
            {
              title: "NumPy: the absolute basics for beginners",
              url: "https://numpy.org/doc/stable/user/absolute_beginners.html",
              kind: "Docs",
            },
            { title: "NumPy user guide", url: "https://numpy.org/doc/stable/user/", kind: "Docs" },
          ],
        },
        {
          id: "ai-git",
          title: "Git for data work",
          summary:
            "Version control for notebooks, scripts and small datasets, so you can undo mistakes and share reviewable work with clients and reviewers.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Commits, branches and merges",
            "GitHub remotes and pull requests",
            ".gitignore for data and secrets",
            "Keeping raw data out of the repo",
            "Readable commit messages",
          ],
          checks: [
            "Set up a repository that ignores raw client data, .env files and virtual environments.",
            "Recover a file from an earlier commit after breaking it.",
            "Open a pull request with a short description a reviewer can follow.",
          ],
          resources: [
            { title: "Pro Git book", url: "https://git-scm.com/book/en/v2", kind: "Book" },
            { title: "Git documentation", url: "https://git-scm.com/doc", kind: "Docs" },
          ],
        },
      ],
      project: {
        title: "Mobile recharge sales summary script",
        brief:
          "A recharge and bKash agent shop in Mymensingh keeps a daily CSV export of transactions and wants a weekly total per operator without opening Excel. Write a small Python script, kept in Git, that reads the files and prints a summary.",
        deliverables: [
          "A Git repository with a README that explains how to set up and run the script",
          "A requirements.txt and instructions for creating a virtual environment",
          "A script that reads a folder of CSVs and outputs totals per operator and per day",
          "A short notebook showing the same numbers with explanations",
        ],
        duration: "1 week",
      },
    },
    {
      id: "ai-data",
      title: "Data cleaning and analytics SQL",
      summary:
        "Most paid data work in Bangladesh starts with messy spreadsheets. Learn to clean them in pandas and to answer questions with SQL.",
      topics: [
        {
          id: "ai-sheets",
          title: "From spreadsheets to pandas",
          summary:
            "Move work that clients do by hand in Excel or Google Sheets into repeatable pandas code, without losing the logic they rely on.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Reading Excel and CSV files",
            "Sheets, header rows and merged cells",
            "VLOOKUP as a merge",
            "Pivot tables as groupby",
            "Exporting results back to Excel",
          ],
          checks: [
            "Recreate a client's pivot table in pandas and get the same totals.",
            "Load a workbook with several sheets and a messy header into a clean DataFrame.",
          ],
          resources: [
            {
              title: "pandas: getting started",
              url: "https://pandas.pydata.org/docs/getting_started/",
              kind: "Docs",
            },
            { title: "Kaggle Learn: pandas", url: "https://www.kaggle.com/learn/pandas", kind: "Course" },
          ],
        },
        {
          id: "ai-pandas",
          title: "pandas",
          summary:
            "Load, filter, join, reshape and summarise tabular data. This is the tool you will use on almost every client project.",
          duration: "12 hours",
          level: "core",
          concepts: [
            "DataFrame and Series",
            "Selecting with loc and boolean masks",
            "groupby and aggregation",
            "merge and concat",
            "Pivot and melt",
            "Datetime columns and resampling",
          ],
          checks: [
            "Join an orders table to a customers table and find the top 10 customers by revenue.",
            "Produce monthly sales by product category from daily transactions.",
            "Explain why a merge produced more rows than expected and fix it.",
          ],
          resources: [
            { title: "Kaggle Learn: pandas", url: "https://www.kaggle.com/learn/pandas", kind: "Course" },
            { title: "pandas user guide", url: "https://pandas.pydata.org/docs/user_guide/index.html", kind: "Docs" },
          ],
        },
        {
          id: "ai-cleaning",
          title: "Cleaning messy local data",
          summary:
            "Fix the problems real Bangladeshi data has: Bangla and English digits mixed together, inconsistent district spellings, phone numbers in many formats and dates in three styles.",
          duration: "8 hours",
          level: "core",
          concepts: [
            "Missing values and how to treat them",
            "Duplicates and near-duplicates",
            "Converting Bangla digits to numbers",
            "Standardising names, districts and phone numbers",
            "Parsing mixed date formats",
            "Keeping raw data untouched",
          ],
          checks: [
            "Convert a column with values like ১,২৫০ and 1250 into one numeric column.",
            "Normalise phone numbers written as +880, 880 and 01 prefixes to one format.",
            "Write down every cleaning rule you applied so a reviewer can check it.",
          ],
          resources: [
            { title: "Kaggle Learn: Data cleaning", url: "https://www.kaggle.com/learn/data-cleaning", kind: "Course" },
            {
              title: "pandas user guide: working with missing data",
              url: "https://pandas.pydata.org/docs/user_guide/missing_data.html",
              kind: "Docs",
            },
            {
              title: "pandas user guide: working with text data",
              url: "https://pandas.pydata.org/docs/user_guide/text.html",
              kind: "Docs",
            },
          ],
        },
        {
          id: "ai-sql",
          title: "Analytics SQL",
          summary:
            "SELECT, filtering, aggregation and joins to answer business questions directly from a database, which many clients already have behind their POS or website.",
          duration: "10 hours",
          level: "core",
          concepts: [
            "SELECT, WHERE and ORDER BY",
            "GROUP BY and HAVING",
            "Inner and left joins",
            "NULL handling",
            "Subqueries and CTEs",
          ],
          checks: [
            "Write a query that returns revenue per branch per month from orders and branches tables.",
            "Find customers who ordered once and never came back using a left join.",
            "Explain why a COUNT went up after adding a join.",
          ],
          resources: [
            { title: "Kaggle Learn: Intro to SQL", url: "https://www.kaggle.com/learn/intro-to-sql", kind: "Course" },
            { title: "Mode SQL tutorial", url: "https://mode.com/sql-tutorial/", kind: "Course" },
          ],
        },
        {
          id: "ai-sql-window",
          title: "Window functions and cohorts",
          summary:
            "Running totals, rankings, month-over-month change and retention cohorts, which are the questions owners ask most once they trust the basic numbers.",
          duration: "6 hours",
          level: "recommended",
          concepts: [
            "OVER and PARTITION BY",
            "ROW_NUMBER and RANK",
            "LAG and LEAD",
            "Running totals",
            "Cohort retention tables",
          ],
          checks: [
            "Compute month-over-month sales growth per branch in one query.",
            "Build a cohort table showing how many first-time customers return in later months.",
          ],
          resources: [
            { title: "Kaggle Learn: Advanced SQL", url: "https://www.kaggle.com/learn/advanced-sql", kind: "Course" },
            {
              title: "PostgreSQL tutorial: window functions",
              url: "https://www.postgresql.org/docs/current/tutorial-window.html",
              kind: "Docs",
            },
            { title: "Mode SQL tutorial", url: "https://mode.com/sql-tutorial/", kind: "Course" },
          ],
        },
      ],
      project: {
        title: "Clean and query a pharmacy's sales records",
        brief:
          "A two-branch pharmacy in Chattogram has a year of sales in separate Excel files per branch, with Bangla and English product names and inconsistent dates. They want to know which medicines sell most each month and which customers have stopped coming.",
        deliverables: [
          "A pandas cleaning notebook that combines both branches into one table, with every cleaning rule documented",
          "A SQLite database loaded from the cleaned data",
          "Five SQL queries answering the owner's questions, including one with a window function",
          "A one-page summary of findings in plain English",
        ],
        duration: "2 weeks",
      },
    },
    {
      id: "ai-analysis",
      title: "Statistics and visualisation",
      summary:
        "Turn clean data into honest conclusions and charts that answer a question instead of decorating a slide.",
      topics: [
        {
          id: "ai-eda",
          title: "Exploratory data analysis",
          summary:
            "A routine for getting to know a new dataset before modelling, so you catch data problems and obvious answers early.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Summary statistics",
            "Distributions and outliers",
            "Group comparisons",
            "Checking data against business knowledge",
            "Writing down questions as you go",
          ],
          checks: [
            "Produce an EDA notebook that lists data problems found and the questions they raise.",
            "Spot an outlier that is a data-entry error rather than a real sale.",
          ],
          resources: [
            { title: "pandas: getting started", url: "https://pandas.pydata.org/docs/getting_started/", kind: "Docs" },
            { title: "seaborn tutorial", url: "https://seaborn.pydata.org/tutorial.html", kind: "Docs" },
          ],
        },
        {
          id: "ai-viz",
          title: "Visualising data",
          summary:
            "Choose the right chart, label it clearly and avoid misleading scales. A good chart is often the whole deliverable for a small business.",
          duration: "7 hours",
          level: "core",
          concepts: [
            "Bar, line, scatter and histogram",
            "Choosing a chart for the question",
            "Axes, labels and titles that state the finding",
            "Colour used for meaning",
            "Small multiples",
          ],
          checks: [
            "Make a chart whose title states the finding, such as sales fell 20 percent in Ramadan.",
            "Redraw a cluttered chart so one comparison stands out.",
            "Explain why a truncated y-axis can mislead.",
          ],
          resources: [
            {
              title: "Kaggle Learn: Data visualization",
              url: "https://www.kaggle.com/learn/data-visualization",
              kind: "Course",
            },
            { title: "Matplotlib tutorials", url: "https://matplotlib.org/stable/tutorials/index", kind: "Docs" },
            { title: "seaborn tutorial", url: "https://seaborn.pydata.org/tutorial.html", kind: "Docs" },
          ],
        },
        {
          id: "ai-dashboards",
          title: "Simple dashboards",
          summary:
            "A small interactive page the owner can open each week, built in Python, instead of a new report every time they have a question.",
          duration: "6 hours",
          level: "recommended",
          concepts: [
            "Picking three to five metrics that matter",
            "Filters by date and branch",
            "Refreshing from new data",
            "Layout for a phone screen",
            "Streamlit basics",
          ],
          checks: [
            "Build a dashboard showing weekly sales and top products with a date filter.",
            "Explain each number on the dashboard and where it comes from.",
          ],
          resources: [
            { title: "Streamlit documentation", url: "https://docs.streamlit.io/", kind: "Docs" },
            {
              title: "Kaggle Learn: Data visualization",
              url: "https://www.kaggle.com/learn/data-visualization",
              kind: "Course",
            },
          ],
        },
        {
          id: "ai-stats",
          title: "Statistics you'll use",
          summary:
            "Distributions, sampling, confidence intervals and why correlation misleads. Needed to tell a client whether a change is real or noise.",
          duration: "12 hours",
          level: "core",
          concepts: [
            "Mean, median and spread",
            "Normal and skewed distributions",
            "Sampling and sampling bias",
            "Confidence intervals",
            "Correlation versus causation",
            "Simpson's paradox",
          ],
          checks: [
            "Explain why median delivery time is more useful than mean when a few orders are very late.",
            "Compute and interpret a confidence interval for average order value.",
            "Name the sampling bias in a survey collected only from Facebook followers.",
          ],
          resources: [
            { title: "OpenIntro Statistics", url: "https://openintro.org/book/os/", kind: "Book" },
            { title: "An Introduction to Statistical Learning", url: "https://www.statlearning.com", kind: "Book" },
          ],
        },
        {
          id: "ai-ab",
          title: "A/B tests and experiments",
          summary:
            "Design and read simple experiments, such as two Facebook ad versions or two price points, without fooling yourself or the client.",
          duration: "6 hours",
          level: "recommended",
          concepts: [
            "Control and treatment groups",
            "Randomisation",
            "Hypothesis tests and p-values",
            "Sample size and test duration",
            "Stopping a test too early",
          ],
          checks: [
            "Decide whether a 3 percent difference in conversion between two ads is likely real given the sample sizes.",
            "Write a test plan that fixes the metric and duration before the test starts.",
          ],
          resources: [
            { title: "OpenIntro Statistics", url: "https://openintro.org/book/os/", kind: "Book" },
            { title: "Mode SQL tutorial", url: "https://mode.com/sql-tutorial/", kind: "Course" },
          ],
        },
      ],
      project: {
        title: "Donation and campaign report for an NGO",
        brief:
          "A youth education NGO in Sylhet ran two SMS appeal versions last quarter and has donation records in Google Sheets. They want to know which appeal worked better, how donations vary by month and a dashboard they can check themselves.",
        deliverables: [
          "An EDA notebook with data problems and fixes listed",
          "A comparison of the two appeals with a confidence interval and a plain-language verdict",
          "Four to six charts whose titles state the finding",
          "A Streamlit dashboard with a date filter",
        ],
        duration: "2 weeks",
      },
    },
    {
      id: "ai-ml",
      title: "Classic machine learning",
      summary:
        "Regression and classification with scikit-learn, evaluated honestly and simple enough to explain to a client.",
      topics: [
        {
          id: "ai-ml-workflow",
          title: "The machine learning workflow",
          summary:
            "Framing a business question as a prediction problem, splitting data and setting a baseline, so you know whether a model is worth building at all.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "Features and target",
            "Regression versus classification",
            "Train, validation and test splits",
            "Baselines",
            "Data leakage",
          ],
          checks: [
            "Turn a request like which customers will stop buying into a target column and a set of features.",
            "Build a baseline that a model must beat and report its score.",
            "Spot a feature that leaks the answer.",
          ],
          resources: [
            {
              title: "Kaggle Learn: Intro to machine learning",
              url: "https://www.kaggle.com/learn/intro-to-machine-learning",
              kind: "Course",
            },
            {
              title: "Google machine learning crash course",
              url: "https://developers.google.com/machine-learning/crash-course",
              kind: "Course",
            },
          ],
        },
        {
          id: "ai-sklearn",
          title: "Regression and classification with scikit-learn",
          summary:
            "Linear and logistic regression, decision trees and random forests. These cover most small-business prediction jobs and are easy to explain.",
          duration: "14 hours",
          level: "core",
          concepts: [
            "fit, predict and score",
            "Linear and logistic regression",
            "Decision trees",
            "Random forests and gradient boosting",
            "Overfitting and underfitting",
            "Class imbalance",
          ],
          checks: [
            "Train a model that predicts monthly sales for a shop and compare it to the baseline.",
            "Train a classifier for late deliveries and explain which features matter most.",
            "Recognise overfitting from training and validation scores.",
          ],
          resources: [
            {
              title: "scikit-learn tutorials",
              url: "https://scikit-learn.org/stable/getting_started.html",
              kind: "Docs",
            },
            {
              title: "Kaggle Learn: Intermediate machine learning",
              url: "https://www.kaggle.com/learn/intermediate-machine-learning",
              kind: "Course",
            },
            { title: "An Introduction to Statistical Learning", url: "https://www.statlearning.com", kind: "Book" },
          ],
        },
        {
          id: "ai-pipelines",
          title: "Cross-validation and pipelines",
          summary:
            "Reliable scores from small datasets and preprocessing bundled with the model, so the same steps run in training and in production.",
          duration: "6 hours",
          level: "core",
          concepts: [
            "k-fold cross-validation",
            "Time-based splits",
            "Pipeline and ColumnTransformer",
            "Hyperparameter search",
            "Saving a model with joblib",
          ],
          checks: [
            "Build one pipeline that scales numbers, encodes categories and trains a model.",
            "Use a time-based split for sales forecasting and explain why a random split is wrong there.",
          ],
          resources: [
            {
              title: "scikit-learn: cross-validation",
              url: "https://scikit-learn.org/stable/modules/cross_validation.html",
              kind: "Docs",
            },
            {
              title: "scikit-learn: pipelines and composite estimators",
              url: "https://scikit-learn.org/stable/modules/compose.html",
              kind: "Docs",
            },
            { title: "scikit-learn user guide", url: "https://scikit-learn.org/stable/user_guide.html", kind: "Docs" },
          ],
        },
        {
          id: "ai-eval",
          title: "Evaluating models and choosing metrics",
          summary:
            "Precision, recall, error measures and choosing a metric that matches the business cost of mistakes, which is what the client actually cares about.",
          duration: "6 hours",
          level: "core",
          concepts: [
            "Confusion matrix",
            "Precision, recall and F1",
            "MAE and RMSE",
            "Thresholds and the cost of errors",
            "ROC and precision-recall curves",
          ],
          checks: [
            "Choose between precision and recall for flagging fraudulent orders and justify it in money terms.",
            "Pick a decision threshold that fits a client's budget for follow-up calls.",
            "Report regression error in taka a shop owner understands.",
          ],
          resources: [
            {
              title: "scikit-learn: metrics and scoring",
              url: "https://scikit-learn.org/stable/modules/model_evaluation.html",
              kind: "Docs",
            },
            {
              title: "Google machine learning crash course",
              url: "https://developers.google.com/machine-learning/crash-course",
              kind: "Course",
            },
          ],
        },
        {
          id: "ai-features",
          title: "Feature engineering",
          summary:
            "Create inputs that carry business meaning, such as days since last order or Eid weeks, which usually improves a model more than changing the algorithm.",
          duration: "8 hours",
          level: "recommended",
          concepts: [
            "Encoding categories",
            "Date features and local holidays",
            "Aggregates per customer",
            "Scaling and transforms",
            "Mutual information",
          ],
          checks: [
            "Add recency, frequency and spend features for each customer from raw orders.",
            "Add Eid and Pohela Boishakh flags to a sales dataset and measure the change in error.",
          ],
          resources: [
            {
              title: "Kaggle Learn: Feature engineering",
              url: "https://www.kaggle.com/learn/feature-engineering",
              kind: "Course",
            },
            {
              title: "scikit-learn: preprocessing data",
              url: "https://scikit-learn.org/stable/modules/preprocessing.html",
              kind: "Docs",
            },
          ],
        },
        {
          id: "ai-explain",
          title: "Explaining model predictions",
          summary:
            "Show which features drive predictions, so a client can trust the model and spot when it is wrong.",
          duration: "4 hours",
          level: "recommended",
          concepts: [
            "Permutation importance",
            "Partial dependence",
            "Explaining a single prediction",
            "Checking for unfair patterns",
          ],
          checks: [
            "Produce a feature importance chart and explain the top three features in plain language.",
            "Find a feature that the model relies on for the wrong reason.",
          ],
          resources: [
            {
              title: "Kaggle Learn: Machine learning explainability",
              url: "https://www.kaggle.com/learn/machine-learning-explainability",
              kind: "Course",
            },
            {
              title: "scikit-learn: inspection",
              url: "https://scikit-learn.org/stable/inspection.html",
              kind: "Docs",
            },
          ],
        },
      ],
      project: {
        title: "Customer churn model for a grocery delivery service",
        brief:
          "A grocery delivery startup in Dhaka wants to know which regular customers are likely to stop ordering next month so they can send a discount SMS. They have 18 months of order history and a budget for 300 messages a month.",
        deliverables: [
          "A feature table built from raw orders, with every feature explained",
          "A scikit-learn pipeline with cross-validated scores against a baseline",
          "A threshold chosen to fit the 300-message budget, with expected hits and misses",
          "A feature importance chart and a one-page explanation for the owner",
        ],
        duration: "2 weeks",
      },
    },
    {
      id: "ai-nlp",
      title: "Text and Bangla language data",
      summary:
        "Customer messages, reviews and forms in Bangla, English and Banglish, and the deep learning basics behind modern language models.",
      topics: [
        {
          id: "ai-nlp-basics",
          title: "Text processing",
          summary:
            "Tokenisation, cleaning and turning text into numbers so it can be counted, searched and classified.",
          duration: "8 hours",
          level: "core",
          concepts: [
            "Tokenisation",
            "Normalisation and stop words",
            "Bag of words and TF-IDF",
            "Subword tokenisers",
            "Text classification with scikit-learn",
          ],
          checks: [
            "Build a TF-IDF and logistic regression classifier that sorts customer messages into order, complaint and question.",
            "Show how a subword tokeniser splits a Bangla sentence and explain the token count.",
          ],
          resources: [
            { title: "Hugging Face LLM course", url: "https://huggingface.co/learn/llm-course", kind: "Course" },
            {
              title: "scikit-learn: text feature extraction",
              url: "https://scikit-learn.org/stable/modules/feature_extraction.html",
              kind: "Docs",
            },
          ],
        },
        {
          id: "ai-bangla",
          title: "Bangla script and Banglish",
          summary:
            "Handle Unicode Bangla, mixed scripts and romanised Banglish, which most Bangladeshi customer text contains and most English-first tools handle badly.",
          duration: "6 hours",
          level: "core",
          concepts: [
            "Unicode code points and normalisation",
            "Conjuncts, hasant and zero-width joiners",
            "Bangla digits and punctuation",
            "Romanised Banglish spelling variation",
            "Code-mixed sentences",
          ],
          checks: [
            "Normalise two visually identical Bangla strings that compare as different.",
            "Group spelling variants such as valo, bhalo and bhaalo before counting words.",
            "Measure how a classifier performs separately on Bangla, English and Banglish messages.",
          ],
          resources: [
            {
              title: "Python Unicode HOWTO",
              url: "https://docs.python.org/3/howto/unicode.html",
              kind: "Docs",
            },
            { title: "Hugging Face LLM course", url: "https://huggingface.co/learn/llm-course", kind: "Course" },
          ],
        },
        {
          id: "ai-embeddings",
          title: "Embeddings and semantic search",
          summary:
            "Represent sentences as vectors so you can find similar messages, group feedback and power retrieval for LLM apps.",
          duration: "6 hours",
          level: "recommended",
          concepts: [
            "Word and sentence embeddings",
            "Cosine similarity",
            "Multilingual embedding models",
            "Nearest-neighbour search",
            "Clustering text",
          ],
          checks: [
            "Find the five past support messages most similar to a new one, across Bangla and English.",
            "Cluster a set of reviews and name each group by reading samples.",
          ],
          resources: [
            { title: "Sentence Transformers documentation", url: "https://sbert.net/", kind: "Docs" },
            { title: "Hugging Face LLM course", url: "https://huggingface.co/learn/llm-course", kind: "Course" },
          ],
        },
        {
          id: "ai-dl",
          title: "Deep learning basics",
          summary:
            "Neural networks, training loops and transfer learning. Useful to understand what language and image models do, but most client work can be done without training one.",
          duration: "16 hours",
          level: "optional",
          concepts: [
            "Neurons, layers and activations",
            "Loss and gradient descent",
            "Training and validation curves",
            "Transfer learning",
            "GPUs and free notebook hardware",
          ],
          checks: [
            "Train a small image or text classifier with a pretrained model on a free GPU notebook.",
            "Read training curves and say whether the model is overfitting.",
          ],
          resources: [
            { title: "Practical deep learning for coders", url: "https://course.fast.ai", kind: "Course" },
            {
              title: "Kaggle Learn: Intro to deep learning",
              url: "https://www.kaggle.com/learn/intro-to-deep-learning",
              kind: "Course",
            },
          ],
        },
      ],
      project: {
        title: "Sorting customer messages for an online clothing shop",
        brief:
          "A Facebook-based clothing seller in Narayanganj gets about 200 messages a day in Bangla, English and Banglish. They want messages tagged as order, size question, delivery complaint or other so the right person replies first.",
        deliverables: [
          "A labelled sample of at least 400 anonymised messages with a labelling guide",
          "A text-cleaning function that handles Bangla digits, Unicode normalisation and common Banglish spellings",
          "A TF-IDF classifier and an embedding-based classifier compared on the same test set",
          "Accuracy broken down by script, with examples of the main errors",
        ],
        duration: "2 weeks",
      },
    },
    {
      id: "ai-llm",
      title: "Building with LLMs",
      summary:
        "Use large language model APIs for real features, with structured output, retrieval and a test set so quality is measured rather than guessed.",
      topics: [
        {
          id: "ai-llm-apps",
          title: "Prompting and structured output",
          summary:
            "Write prompts that give consistent results and get JSON back that your code can validate, which is what makes an LLM usable inside a product.",
          duration: "8 hours",
          level: "core",
          concepts: [
            "System and user messages",
            "Few-shot examples",
            "JSON output and schema validation",
            "Temperature and determinism",
            "Handling refusals and errors",
          ],
          checks: [
            "Extract product, quantity and address from a Banglish order message into validated JSON.",
            "Write a prompt that keeps working when the input is in Bangla, English or both.",
            "Handle a malformed response without crashing the app.",
          ],
          resources: [
            { title: "Hugging Face LLM course", url: "https://huggingface.co/learn/llm-course", kind: "Course" },
            { title: "Pydantic documentation", url: "https://docs.pydantic.dev/latest/", kind: "Docs" },
          ],
        },
        {
          id: "ai-rag",
          title: "Retrieval-augmented generation",
          summary:
            "Answer questions from a client's own documents, such as a product catalogue or an NGO's policy handbook, by retrieving relevant passages before generating.",
          duration: "8 hours",
          level: "recommended",
          concepts: [
            "Chunking documents",
            "Embedding and indexing",
            "Retrieving top passages",
            "Citing sources in answers",
            "Saying I don't know",
          ],
          checks: [
            "Build a question-answering script over a 30-page Bangla handbook that cites the page it used.",
            "Show a case where retrieval failed and change chunking to fix it.",
          ],
          resources: [
            { title: "Hugging Face LLM course", url: "https://huggingface.co/learn/llm-course", kind: "Course" },
            { title: "Sentence Transformers documentation", url: "https://sbert.net/", kind: "Docs" },
          ],
        },
        {
          id: "ai-llm-eval",
          title: "Evaluating LLM features",
          summary:
            "Build a small test set and scoring method so you can tell whether a prompt change made things better or worse before the client notices.",
          duration: "6 hours",
          level: "core",
          concepts: [
            "Test sets from real examples",
            "Exact-match and rubric scoring",
            "Spot-checking by hand",
            "Regression testing prompts",
            "Tracking failure categories",
          ],
          checks: [
            "Create a 50-example test set with expected outputs and score two prompt versions on it.",
            "Report accuracy per language and list the three most common failure types.",
          ],
          resources: [
            { title: "Hugging Face LLM course", url: "https://huggingface.co/learn/llm-course", kind: "Course" },
            {
              title: "scikit-learn: metrics and scoring",
              url: "https://scikit-learn.org/stable/modules/model_evaluation.html",
              kind: "Docs",
            },
          ],
        },
        {
          id: "ai-llm-cost",
          title: "Cost, latency and safety",
          summary:
            "Estimate monthly API cost in taka, keep responses fast enough and stop the feature leaking private data or saying things the business would not.",
          duration: "4 hours",
          level: "recommended",
          concepts: [
            "Tokens and pricing",
            "Caching and smaller models",
            "Timeouts and fallbacks",
            "Prompt injection",
            "Removing personal data before sending",
          ],
          checks: [
            "Estimate the monthly cost of a feature from message volume and average token count.",
            "Show how a user message could override instructions and add a guard against it.",
          ],
          resources: [
            { title: "Hugging Face LLM course", url: "https://huggingface.co/learn/llm-course", kind: "Course" },
            {
              title: "Kaggle Learn: Intro to AI ethics",
              url: "https://www.kaggle.com/learn/intro-to-ai-ethics",
              kind: "Course",
            },
          ],
        },
        {
          id: "ai-finetune",
          title: "Fine-tuning",
          summary:
            "Adapting a pretrained model to a narrow task. Learn when it is worth it compared with better prompts or retrieval, and how to do it on a small budget.",
          duration: "8 hours",
          level: "optional",
          concepts: [
            "When prompting is enough",
            "Preparing a training set",
            "Fine-tuning a small pretrained model",
            "Parameter-efficient methods",
            "Comparing against the prompt baseline",
          ],
          checks: [
            "Fine-tune a small multilingual model for a classification task on a free GPU notebook.",
            "Decide with numbers whether fine-tuning beat a prompted model on your test set.",
          ],
          resources: [
            { title: "Hugging Face LLM course", url: "https://huggingface.co/learn/llm-course", kind: "Course" },
            { title: "Practical deep learning for coders", url: "https://course.fast.ai", kind: "Course" },
          ],
        },
      ],
      project: {
        title: "Order-taking assistant for a home bakery",
        brief:
          "A home bakery in Rajshahi takes custom cake orders over WhatsApp and Messenger in Banglish. The owner wants each message turned into a structured order (flavour, size, date, address, phone) she can confirm with one tap.",
        deliverables: [
          "A prompt and schema that return validated JSON orders",
          "A 50-message test set with expected outputs and a scoring script",
          "Results for at least two prompt versions, with accuracy per field",
          "A monthly cost estimate and a note on what personal data leaves the device",
        ],
        duration: "2 weeks",
      },
    },
    {
      id: "ai-ship",
      title: "Shipping models and client work",
      summary:
        "A model only counts once someone can use it. Serve it, package it, handle data responsibly and explain the result to the person paying.",
      topics: [
        {
          id: "ai-fastapi",
          title: "Serving models with FastAPI",
          summary:
            "Wrap a trained model or LLM feature in a typed, documented HTTP API that a website or app can call.",
          duration: "8 hours",
          level: "core",
          concepts: [
            "Path operations and request bodies",
            "Pydantic models for input validation",
            "Loading a model once at startup",
            "Automatic API docs",
            "Error responses and logging",
          ],
          checks: [
            "Serve a saved scikit-learn pipeline at a /predict endpoint that rejects invalid input.",
            "Call your API from another script and from the interactive docs page.",
          ],
          resources: [
            { title: "FastAPI tutorial", url: "https://fastapi.tiangolo.com/tutorial/", kind: "Docs" },
            { title: "Pydantic documentation", url: "https://docs.pydantic.dev/latest/", kind: "Docs" },
          ],
        },
        {
          id: "ai-docker",
          title: "Docker for data apps",
          summary:
            "Package your API with its exact Python version and dependencies so it runs the same on a cheap VPS as on your laptop.",
          duration: "6 hours",
          level: "core",
          concepts: [
            "Images and containers",
            "Writing a Dockerfile",
            "Environment variables for secrets",
            "Image size and model files",
            "Running on a VPS",
          ],
          checks: [
            "Build a Docker image of your FastAPI model service and run it locally.",
            "Pass an API key through an environment variable instead of the code.",
          ],
          resources: [
            { title: "Docker: get started", url: "https://docs.docker.com/get-started/", kind: "Docs" },
            {
              title: "FastAPI in containers",
              url: "https://fastapi.tiangolo.com/deployment/docker/",
              kind: "Docs",
            },
          ],
        },
        {
          id: "ai-monitoring",
          title: "Keeping a model working",
          summary:
            "Check predictions after launch, notice when data changes, for example after a price rise or a new product line, and retrain on a schedule.",
          duration: "4 hours",
          level: "recommended",
          concepts: [
            "Logging inputs and predictions",
            "Data drift",
            "Scheduled retraining",
            "Versioning models",
            "Simple health checks",
          ],
          checks: [
            "Log every prediction with a timestamp and model version.",
            "Write a monthly check that flags when input data no longer looks like training data.",
          ],
          resources: [
            {
              title: "Google machine learning crash course",
              url: "https://developers.google.com/machine-learning/crash-course",
              kind: "Course",
            },
            { title: "FastAPI tutorial", url: "https://fastapi.tiangolo.com/tutorial/", kind: "Docs" },
          ],
        },
        {
          id: "ai-ethics",
          title: "Data ethics and privacy",
          summary:
            "Handle customer phone numbers, health data and NID details responsibly, ask for only what you need and check models for unfair outcomes.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Collecting only what is needed",
            "Anonymising and pseudonymising data",
            "Consent and purpose",
            "Storing and deleting client data",
            "Bias and fairness checks",
          ],
          checks: [
            "Remove or mask names, phone numbers and addresses from a dataset before analysis.",
            "Write a short data-handling note for a client saying what you keep, where and for how long.",
            "Check whether a model's error rate differs across districts or genders.",
          ],
          resources: [
            {
              title: "Kaggle Learn: Intro to AI ethics",
              url: "https://www.kaggle.com/learn/intro-to-ai-ethics",
              kind: "Course",
            },
            {
              title: "Kaggle Learn: Machine learning explainability",
              url: "https://www.kaggle.com/learn/machine-learning-explainability",
              kind: "Course",
            },
          ],
        },
        {
          id: "ai-scoping",
          title: "Scoping a data project",
          summary:
            "Turn a vague request like use AI for my shop into a fixed question, data list, success measure, price and timeline that fit an escrow milestone.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "The decision the client wants to make",
            "Checking data before quoting",
            "Measurable success criteria",
            "Milestones that match escrow releases",
            "Saying no to the wrong project",
          ],
          checks: [
            "Write a one-page scope with question, data, deliverables, success measure and price.",
            "Split a project into two or three milestones a client can approve separately.",
          ],
          resources: [
            {
              title: "Google: introduction to machine learning problem framing",
              url: "https://developers.google.com/machine-learning/problem-framing",
              kind: "Course",
            },
            {
              title: "Google machine learning crash course",
              url: "https://developers.google.com/machine-learning/crash-course",
              kind: "Course",
            },
          ],
        },
        {
          id: "ai-communicate",
          title: "Communicating results to owners",
          summary:
            "Explain findings and model limits to a business owner in plain Bangla or English, with the decision first and the method last.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Lead with the recommendation",
            "Numbers in taka and customers, not metrics",
            "Showing uncertainty honestly",
            "One chart per point",
            "Handover notes for the client",
          ],
          checks: [
            "Write a one-page summary a shop owner can act on without asking what a metric means.",
            "Explain a model's error rate as how many wrong calls per hundred customers.",
            "Present results in a 10-minute call and answer questions without jargon.",
          ],
          resources: [
            {
              title: "Kaggle Learn: Data visualization",
              url: "https://www.kaggle.com/learn/data-visualization",
              kind: "Course",
            },
            {
              title: "Kaggle Learn: Machine learning explainability",
              url: "https://www.kaggle.com/learn/machine-learning-explainability",
              kind: "Course",
            },
          ],
        },
      ],
      project: {
        title: "Practice brief: health hotline message triage",
        brief:
          "A community health NGO in Kurigram receives patient messages in Bangla and Banglish and wants urgent ones flagged for a nurse within minutes. Build a reviewed text classifier served behind an API, scoped and documented as a real client engagement, and submit it for review as a case study.",
        deliverables: [
          "A one-page scope with success measure, milestones and a data-handling note",
          "An anonymised labelled dataset and a classifier with recall on urgent messages reported per script",
          "A Dockerised FastAPI service with input validation and prediction logging",
          "A plain-language report for the NGO explaining what the model catches, what it misses and how to use it safely",
          "A short recorded walkthrough for reviewers",
        ],
        duration: "3 weeks",
      },
    },
  ],
};
