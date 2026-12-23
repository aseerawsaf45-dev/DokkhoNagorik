import type { PublicRoadmap } from "../types";

export const spreadsheetsRoadmap: PublicRoadmap = {
  slug: "spreadsheets",
  kind: "skill",
  group: "Office and admin",
  interests: ["Data Analytics", "Finance", "Business and Entrepreneurship"],
  title: "Excel and Google Sheets",
  bangla: "এক্সেল ও গুগল শিট",
  audience:
    "For anyone who wants to keep records, track money or stock, and make simple reports at work or for their own business.",
  summary:
    "Cells, formulas and functions, then cleaning, sorting, looking up and summarising data, then charts and shared reports, ending with a sales and stock tracker for a small shop.",
  prerequisites: "Comfort using a computer and basic arithmetic; no previous spreadsheet use is needed.",
  outcomes: [
    "Build tidy sheets with formulas that update themselves",
    "Clean messy data and look up values across sheets",
    "Summarise data with pivot tables and charts",
    "Share a sheet safely so others can enter data without breaking it",
  ],
  tools: ["Google Sheets", "Microsoft Excel (or Excel for the web)", "Google Forms"],
  software: [
    { name: "Google Sheets", stage: "start", free: true, phone: true, use: "Shared sheets that work on a phone" },
    { name: "Microsoft Excel", stage: "start", phone: true, use: "The spreadsheet most offices use" },
    { name: "Excel PivotTables", stage: "grow", use: "Summaries and reports from big lists" },
    { name: "Power Query", stage: "pro", use: "Cleaning and combining data automatically" },
    { name: "Power BI", stage: "pro", free: true, use: "Dashboards for managers" },
    { name: "Looker Studio", stage: "pro", free: true, use: "Free dashboards from Google Sheets" },
  ],
  sections: [
    {
      id: "ss-start",
      title: "Spreadsheet basics",
      summary: "Enter data neatly and make the sheet do the arithmetic.",
      topics: [
        {
          id: "ss-basics",
          title: "Cells, rows and tidy layout",
          summary:
            "Entering data, formatting numbers and dates, freezing headers and keeping one record per row. A tidy layout makes every later step easier and avoids errors.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "One row per record, one column per field",
            "Number, date and currency formats",
            "Freezing header rows",
            "Sheets and tabs",
          ],
          checks: [
            "Set up a sheet with clear headers and one record per row",
            "Format money columns and dates consistently",
            "Freeze the header so it stays visible while scrolling",
          ],
          resources: [
            { title: "GCFGlobal LearnFree: Google Sheets", url: "https://www.learnfree.org/series/google-sheets", kind: "Course" },
            { title: "GCFGlobal LearnFree: Excel foundations", url: "https://www.learnfree.org/series/excel-foundations", kind: "Course" },
          ],
        },
        {
          id: "ss-formulas",
          title: "Formulas and cell references",
          summary:
            "Writing formulas, copying them down and fixing references with the $ sign. Formulas turn a sheet from a list into a tool that does the work.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Operators and order of operations",
            "Relative and absolute references",
            "Copying formulas down a column",
            "Common errors like #DIV/0! and #REF!",
          ],
          checks: [
            "Calculate line totals and a grand total that update when a price changes",
            "Use an absolute reference for a fixed rate such as a discount",
            "Find and fix the cause of a #REF! error",
          ],
          resources: [
            {
              title: "Microsoft Support: Overview of formulas in Excel",
              url: "https://support.microsoft.com/en-us/excel/get-started/overview-of-formulas-in-excel",
              kind: "Docs",
            },
            {
              title: "Microsoft Support: Switch between relative and absolute references",
              url: "https://support.microsoft.com/en-us/excel/switch-between-relative-and-absolute-references",
              kind: "Docs",
            },
            { title: "Google Sheets Help: Add formulas and functions", url: "https://support.google.com/docs/answer/46977", kind: "Docs" },
          ],
        },
        {
          id: "ss-functions",
          title: "Everyday functions",
          summary:
            "SUM, AVERAGE, MIN, MAX, COUNT, IF, COUNTIF and SUMIF. These cover most office and small-business calculations.",
          duration: "5 hours",
          level: "core",
          concepts: [
            "SUM, AVERAGE, MIN, MAX",
            "COUNT and COUNTA",
            "IF for simple decisions",
            "COUNTIF and SUMIF",
          ],
          checks: [
            "Show total sales per product with SUMIF",
            "Flag items as \"Reorder\" with IF when stock falls below a level",
            "Count how many orders came from each area with COUNTIF",
          ],
          resources: [
            { title: "Microsoft Support: IF function", url: "https://support.microsoft.com/en-us/excel/functions/if-function", kind: "Docs" },
            { title: "Microsoft Support: SUMIF function", url: "https://support.microsoft.com/en-us/excel/functions/sumif-function", kind: "Docs" },
            { title: "Google Sheets Help: SUMIF", url: "https://support.google.com/docs/answer/3093583", kind: "Docs" },
          ],
        },
      ],
      project: {
        title: "Family monthly budget",
        brief: "Build a sheet that tracks one month of income and spending, with sample numbers if you prefer.",
        deliverables: ["Tidy table with dates and categories", "Totals that update by themselves", "Summary by category"],
        duration: "1 week",
      },
    },
    {
      id: "ss-data",
      title: "Working with data",
      summary: "Clean, organise, look up and summarise real data.",
      topics: [
        {
          id: "ss-clean",
          title: "Cleaning data and preventing errors",
          summary:
            "Removing duplicates, trimming spaces, splitting columns and adding dropdowns. Most real data is messy, and dirty data gives wrong totals.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Remove duplicates",
            "TRIM and split text to columns",
            "Consistent spellings and categories",
            "Data validation and dropdowns",
          ],
          checks: [
            "Clean a list with duplicate customers and extra spaces",
            "Split full names or addresses into separate columns",
            "Add a dropdown so staff can only pick valid categories",
          ],
          resources: [
            {
              title: "Microsoft Support: Top ten ways to clean your data",
              url: "https://support.microsoft.com/en-us/excel/top-ten-ways-to-clean-your-data",
              kind: "Docs",
            },
            {
              title: "Microsoft Support: Apply data validation to cells",
              url: "https://support.microsoft.com/en-us/office/apply-data-validation-to-cells-29fecbcc-d1b9-42c1-9d76-eff3ce5f7249",
              kind: "Docs",
            },
            { title: "Google Sheets Help: Create an in-cell dropdown list", url: "https://support.google.com/docs/answer/186103", kind: "Docs" },
          ],
        },
        {
          id: "ss-sort",
          title: "Sorting, filtering and tables",
          summary:
            "Sorting by one or more columns, filtering to what you need and turning ranges into tables. This is how you answer quick questions from a big list.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Sort by multiple columns",
            "Filters and filter views",
            "Excel tables",
            "The FILTER function",
          ],
          checks: [
            "Sort orders by date, then by amount",
            "Filter to show only unpaid orders from one area",
            "Turn a range into a table so new rows are included automatically",
          ],
          resources: [
            { title: "Google Sheets Help: Sort and filter your data", url: "https://support.google.com/docs/answer/3540681", kind: "Docs" },
            { title: "Microsoft Support: Overview of Excel tables", url: "https://support.microsoft.com/en-us/excel/overview-of-excel-tables", kind: "Docs" },
          ],
        },
        {
          id: "ss-lookup",
          title: "Lookups across sheets",
          summary:
            "Using XLOOKUP or VLOOKUP to pull a price, name or category from another table. Lookups connect a product list to an order list without retyping.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Lookup tables",
            "XLOOKUP",
            "VLOOKUP and exact match",
            "Handling missing values",
          ],
          checks: [
            "Fill prices in an order sheet from a separate product list",
            "Show a clear message instead of an error when a code is not found",
            "Explain why exact match matters for product codes",
          ],
          resources: [
            {
              title: "Microsoft Support: XLOOKUP function",
              url: "https://support.microsoft.com/en-us/office/xlookup-function-b7fd680e-6d10-43e6-84f9-88eae8bf5929",
              kind: "Docs",
            },
            { title: "Google Sheets Help: VLOOKUP", url: "https://support.google.com/docs/answer/3093318", kind: "Docs" },
          ],
        },
        {
          id: "ss-pivot",
          title: "Pivot tables",
          summary:
            "Summarising thousands of rows by month, product or area in a few clicks. Pivot tables answer most \"how much, by what\" questions a manager asks.",
          duration: "4 hours",
          level: "core",
          concepts: [
            "Rows, columns, values and filters",
            "Grouping dates by month",
            "Sum, count and average",
            "Refreshing after new data",
          ],
          checks: [
            "Build a pivot table of sales by month and product",
            "Find the best-selling product in each area",
            "Refresh the pivot after adding new rows",
          ],
          resources: [
            {
              title: "Microsoft Support: Create a PivotTable",
              url: "https://support.microsoft.com/en-us/office/create-a-pivottable-to-analyze-worksheet-data-a9a84538-bfe9-40a9-a8e9-f99134456576",
              kind: "Docs",
            },
            { title: "Google Sheets Help: Create and use pivot tables", url: "https://support.google.com/docs/answer/1272900", kind: "Docs" },
          ],
        },
      ],
      project: {
        title: "Clean a messy order list",
        brief: "Make or copy a messy list of 50 sample orders with duplicates and spelling mistakes, then clean it and answer questions from it.",
        deliverables: ["Original and cleaned sheets", "Price lookup from a second sheet", "Pivot table of sales by product and month"],
        duration: "1 week",
      },
    },
    {
      id: "ss-report",
      title: "Reports and sharing",
      summary: "Present results clearly and let others use the sheet safely.",
      topics: [
        {
          id: "ss-charts",
          title: "Charts",
          summary:
            "Choosing the right chart, labelling it and keeping it simple. A good chart lets a busy owner see a trend in seconds.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "Column, line and pie: when to use each",
            "Titles, labels and units",
            "Removing clutter",
            "Charts from pivot tables",
          ],
          checks: [
            "Make a line chart of monthly sales with a clear title and axis labels",
            "Choose a column chart over a pie chart when comparing many items",
            "Remove gridlines and colours that add nothing",
          ],
          resources: [
            {
              title: "Microsoft Support: Create a chart from start to finish",
              url: "https://support.microsoft.com/en-us/office/create-a-chart-from-start-to-finish-0baf399e-dd61-4e18-8a73-b3fd5d5680c2",
              kind: "Docs",
            },
            { title: "Google Sheets Help: Types of charts and graphs", url: "https://support.google.com/docs/answer/190718", kind: "Docs" },
          ],
        },
        {
          id: "ss-conditional",
          title: "Conditional formatting",
          summary:
            "Colouring cells by rules, such as low stock in red or overdue payments in orange. It points people to what needs action.",
          duration: "2 hours",
          level: "recommended",
          concepts: [
            "Rules based on values",
            "Rules based on formulas",
            "Colour scales",
            "Using colour sparingly",
          ],
          checks: [
            "Highlight items below reorder level",
            "Highlight a whole row when a payment is overdue",
            "Keep to two or three highlight colours with clear meaning",
          ],
          resources: [
            {
              title: "Microsoft Support: Use conditional formatting to highlight information",
              url: "https://support.microsoft.com/en-us/office/use-conditional-formatting-to-highlight-information-fed60dfa-1d3f-4e13-9ecb-f1951ff89d7f",
              kind: "Docs",
            },
            { title: "Google Sheets Help: Use conditional formatting rules", url: "https://support.google.com/docs/answer/78413", kind: "Docs" },
          ],
        },
        {
          id: "ss-share",
          title: "Sharing, forms and protection",
          summary:
            "Sharing with the right access, collecting entries through Google Forms and protecting formula cells. Shared sheets break easily unless you plan for other people.",
          duration: "3 hours",
          level: "core",
          concepts: [
            "View, comment and edit access",
            "Google Forms responses into Sheets",
            "Protected ranges",
            "Version history",
          ],
          checks: [
            "Share a sheet so staff can enter data but cannot change formulas",
            "Collect orders through a form that writes into a sheet",
            "Restore an earlier version after a mistake",
          ],
          resources: [
            { title: "Google Docs Editors Help: View and manage form responses", url: "https://support.google.com/docs/answer/139706", kind: "Docs" },
            { title: "GCFGlobal LearnFree: Google Sheets", url: "https://www.learnfree.org/series/google-sheets", kind: "Course" },
          ],
        },
      ],
      project: {
        title: "Sales and stock tracker for a small grocery shop",
        brief:
          "A neighbourhood grocery shop writes sales and stock in a notebook. Build a spreadsheet the owner and one staff member can use on a phone or computer. Use mock data that you make up and label it as mock.",
        deliverables: [
          "A product list with codes, prices and reorder levels",
          "A daily sales sheet that looks up prices by product code",
          "A stock sheet that flags items to reorder with conditional formatting",
          "A monthly summary with a pivot table and one chart",
          "Sharing set up so formulas are protected, plus a short how-to note for the owner",
        ],
        duration: "1 week",
      },
    },
  ],
};
