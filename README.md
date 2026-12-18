<div align="center">

# VerbaDB

**The Open-Source Database Manager.**

VerbaDB is a modern desktop application that lets you interact with your databases using natural language.
Forget complex SQL syntax — tell the app what to do, and it translates your words into safe, actionable SQL.

[![Tauri](https://img.shields.io/badge/Tauri-2.0-24C8DB?style=for-the-badge&logo=tauri&logoColor=white)](https://tauri.app/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![Rust](https://img.shields.io/badge/Rust-1.75+-000000?style=for-the-badge&logo=rust&logoColor=white)](https://www.rust-lang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=for-the-badge)](http://makeapullrequest.com)

</div>

---

## 📖 What is VerbaDB?

VerbaDB is not just another database GUI. It is a bridge between human language and raw SQL.

Built with **Rust** for native performance and **React** for a beautiful UI, VerbaDB provides an Excel-like spreadsheet interface to view your data, while a local natural-language parser turns plain English instructions into SQL queries.

Whether you are a beginner who doesn't know SQL, or a senior developer who wants to save time, VerbaDB makes database management fast, readable and safe.

---

## ✨ Key Features

- 🧠 **Natural Language Commands** — Type `delete 13` or `set salary of 13 to 5000` instead of SQL.
- 📊 **Excel-Like Grid** — Powered by AG Grid with server-side pagination (50 rows per page), so tables with millions of rows load instantly.
- 🛡️ **Safety Guards** — Deleting or updating by a name that matches more than one row is blocked. Use the primary key instead.
- 🔐 **Built-in Hashing** — Hash a single password or an entire column with Argon2id, bcrypt, scrypt, PBKDF2, SHA-2, SHA-3, BLAKE2/3 and more.
- ⏪ **SQL Undo / Redo** — Command-driven changes can be reversed. Deleting a row builds an exact `INSERT` to restore it.
- 🔎 **Database Search** — Search across every column; results open in a popup with the primary key highlighted.
- 🌗 **GitHub Themes** — Native-feeling GitHub Dark / Light modes, switchable from every screen.
- 🔌 **Multi-Database Support** — PostgreSQL, MySQL / MariaDB, SQLite, and any Postgres/MySQL URL via Custom Connection.
- 🔒 **100% Local** — Credentials and data never leave your machine.

---

## ✅ What Has Been Built So Far

A quick overview of the current state of VerbaDB:

| Area | Status |
|---|---|
| Connection screen (4 engines + custom URL) | ✅ Working |
| Terms & Conditions gate before login | ✅ Working |
| Reject T&C → closes the app | ✅ Working |
| Per-engine login form (Postgres / MySQL / SQLite / Custom URL) | ✅ Working |
| Custom URL auto-fills host, port, user, password, database | ✅ Working |
| Theme toggle (pill switch) on every screen | ✅ Working |
| GitHub Dark / Light theme applied to the grid | ✅ Working |
| Table tabs at the bottom of the workspace | ✅ Working |
| Server-side pagination (50 rows per page) | ✅ Working |
| Search across all columns (max 20 results) | ✅ Working |
| Search popup highlights the primary key | ✅ Working |
| Command bar with natural-language parser | ✅ Working |
| Add / update / delete rows | ✅ Working |
| Add / drop columns | ✅ Working |
| Raw SQL pass-through (`select`, `alter`) | ✅ Working |
| Safety guards (duplicate names, zero rows, PK required) | ✅ Working |
| Undo / Redo with SQL history | ✅ Working |
| Debug console with executed SQL + row count | ✅ Working |
| Guide modal | ✅ Working |
| Hashing engine (`src/utils/hashing.ts`) | ✅ Working |
| `hash <col> of <target> to <value>` | ✅ Working |
| `hash all <col> with <algo>` (requires PK) | ✅ Working |
| SQLite, PostgreSQL, MySQL/MariaDB introspection | ✅ Working |
| App icon (Turtle logo generated via `tauri icon`) | ✅ Working |

> **⚠️ Important:** Inline grid cell edits are **not automatically persisted**. Double-clicking a cell lets you type, but the change is discarded when you switch tabs or reconnect. To persist edits, use the **command bar** (see Command Reference below).

---

## ⚙️ How it Works (Architecture)

1. **Rust Backend (`src-tauri`)**
   - Uses `sqlx` for direct connections to PostgreSQL, MySQL and SQLite.
   - Introspects `information_schema` / `PRAGMA` to learn tables and columns.
   - Runs all queries, returns affected row counts, and powers pagination.
   - Connection pools are kept in memory, keyed by the connection config.

2. **React Frontend (`src`)**
   - Renders the AG Grid and bottom table tabs.
   - Contains the **NLP Translator** (`parseInstruction`), which splits your sentence into a column, a value and a target row.
   - Contains the **Hashing Engine** (`src/utils/hashing.ts`), powered by `@noble/hashes` and `bcryptjs`.

---

## 📦 Installation (For Regular Users)

1. Open the **[Releases](../../releases)** tab.
2. Download the installer for your OS:
   - **Linux** — `.AppImage` (universal) or `.deb` (Ubuntu/Debian)
   - **Windows** — `.msi` or `.exe`
   - **macOS** — `.dmg`
3. Install, launch, accept the Terms & Conditions, and connect to your database.

> **⚠️ WARNING:** VerbaDB executes raw SQL. **If you delete your database while running a command using this app, we are not responsible for it.** Always create a backup before destructive operations.

---

## 💻 Getting Started (For Developers)

### Prerequisites
- [Node.js](https://nodejs.org/) v18+
- [Rust](https://www.rust-lang.org/tools/install) via `rustup`
- [Tauri Prerequisites](https://tauri.app/v1/guides/getting-started/prerequisites)

### Setup

```bash
# 1. Clone the repository
git clone https://github.com/nirbhayxd/VerbaDB.git

# 2. Enter the project
cd VerbaDB

# 3. Install frontend dependencies
npm install

# 3b. Install hashing dependencies (required by src/utils/hashing.ts)
npm i @noble/hashes bcryptjs

# 4. Run in development mode
npm run tauri dev
