# Shuyang's Engineering Notebook

A personal engineering notebook covering project architecture, technology stacks, implementation details, database concepts, and interview questions, with interactive diagrams and browser-based notes.

## Getting Started

This is a static HTML, CSS, and JavaScript website. It requires no npm dependencies, build step, or application backend.

### Recommended: Run a Local Server

Install Git and Python 3, then run:

```bash
git clone https://github.com/shuyangzhang-sde/shuyangzhang-engineering-notebook.git
cd shuyangzhang-engineering-notebook
python3 scripts/serve.py
```

Open **<http://localhost:8000>** in your browser and choose a project or knowledge topic from the homepage. Keep the terminal running while browsing. Press `Ctrl+C` to stop the server.

If port 8000 is already in use, run `python3 scripts/serve.py 8001` and open <http://localhost:8001> instead.

If you have already downloaded the project, run `python3 scripts/serve.py` from the project directory. You can also open `index.html` with the Live Server extension in VS Code.

### Quick Preview

Double-click `index.html` in the project root to view the static pages in your browser. For regular reading and personal notes, use the local server with a consistent address.

## Topics

- **Real-time Analytics Dashboard**: System architecture, PostgreSQL, Redis, WebSocket, Kubernetes, scaling, deployment, and engineering decisions.
- **Tea Ordering System**: Architecture, order lifecycle, data storage, real-time updates, AWS deployment, and technology guides.
- **Commerce**: E-commerce systems and notes on Java, Spring Boot, MySQL, Redis, RocketMQ, and related technologies.
- **AI Voice Agent**: An entry point for voice application topics and related notebook pages.
- **Database**: SQL, query planning and execution, B-tree, BRIN, composite indexes, PostgreSQL, MySQL, rollups, and pre-aggregation.
- **Interactive Demos and Personal Notes**: Demonstrations of query planning, indexes, and real-time communication, plus notes saved per page.

Some topics are still being expanded.

## Personal Note Storage

Page notes are saved in your current browser's `localStorage` and restored after a refresh. They are not written to project files, included in Git commits, or pushed to GitHub. Notes do not automatically sync across browsers or devices.

Use the same browser and a consistent address, such as `http://localhost:8000`. Changing the protocol, hostname, or port uses a different browser storage location. Clearing site data also removes the corresponding local notes.

## Directory Structure

```text
.
├── index.html                  # Website homepage
├── README.md                   # Project overview and setup instructions
├── projects/                   # Project notebooks
│   ├── analytics/              # Real-time analytics system
│   ├── tea-ordering/           # Tea ordering system
│   ├── commerce/               # E-commerce system
│   └── voice-agent/            # AI voice application
├── knowledge/
│   └── database/               # SQL, indexes, query planning, and performance
├── assets/
│   ├── css/                    # Shared and topic-specific styles
│   ├── js/                     # Navigation, notes, and interactive demos
│   └── images/                 # Images and SVG diagrams
├── design/
│   ├── mockups/                # Homepage design concepts
│   └── previews/               # Screenshots, design previews, and prompts
├── docs/
│   ├── UI_RESTRICTIONS.md      # Established UI and interaction requirements
│   └── legacy-paths.json       # Mapping from old page URLs to new paths
└── scripts/
    └── serve.py                # Local server with support for old page URLs
```

## Editing and URL Compatibility

Browse topics from the homepage. After editing HTML, CSS, or JavaScript, save your changes and refresh the browser. No rebuild is required.

Pages retain their original browser note storage keys after moving into topic directories. Existing notes remain available when using the same browser and site address.

The provided local server redirects old root-level page URLs to their new paths while preserving query parameters and section fragments. Other static servers can serve the new directory structure, but compatibility redirects for old URLs require the provided startup script.
