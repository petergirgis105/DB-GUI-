# 🔬 Psychology Research DB Manager

A simple, browser-based GUI to manage Psychology Research database records. No backend required — runs entirely in your browser with in-memory data storage.

![Demo](https://img.shields.io/badge/status-working-brightgreen)

## 🚀 Quick Start

1. **Clone or download** this repository
2. **Open `index.html`** in any modern web browser
3. Start managing your data!

> 💡 **Tip:** You can also host this for free on [GitHub Pages](https://pages.github.com/) — just push to a repository and enable Pages in Settings.

## ✨ Features

- **6 Data Tables**: Researchers, Ethics Approvals, Studies, Participants, Assignments, Credit Hours
- **CRUD Operations**: Create, Read, Update, Delete records
- **Foreign Key Dropdowns**: Selecting related records shows human-readable names instead of raw IDs
- **Dashboard Stats**: Quick overview of record counts
- **Export JSON**: Copy or download all data as JSON for backup or re-import
- **Responsive Design**: Works on desktop and mobile

## 📊 Pre-loaded Data

The app comes with sample data matching the original SQL database:
- 5 Researchers
- 5 Ethics Approvals
- 5 Studies
- 10 Participants
- 13 Assignments
- 7 Credit Hour Logs

## 📝 How to Use

| Action | How |
|--------|-----|
| **Add** record | Click the green **+ Add** button in any tab |
| **Edit** record | Click the yellow **Edit** button on any row |
| **Delete** record | Click the red **Del** button on any row |
| **Export** data | Go to the **Export JSON** tab and click Copy or Download |

## ⚠️ Important Notes

- **Data is temporary**: Since this runs in the browser without a backend, all changes are lost when you refresh the page.
- **Export regularly**: Use the Export JSON feature to save your work.
- **No validation**: Foreign key constraints are not enforced — you can enter invalid IDs.

## 📄 License

MIT License — feel free to use, modify, and distribute.

---

Built with vanilla HTML, CSS, and JavaScript. No frameworks required.
