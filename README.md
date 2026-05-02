# FastSearch: Trie Auto-Complete Engine ⚡

> An interactive search engine demonstrating the power of the **Trie (Prefix Tree)** Data Structure to achieve `O(L)` string matching latency.

## 🌟 Features
- **Trie Implementation:** Custom JavaScript class implementing `insert`, `searchPrefix`, and `DFS` for autocomplete generation.
- **Microsecond Latency:** Queries a dictionary of technical terms and returns suggestions in fractions of a millisecond.
- **Dynamic Highlighting:** Real-time DOM manipulation to highlight matching prefixes.

## 🛠️ Tech Stack
- **Languages:** HTML5, CSS3, Vanilla JavaScript
- **Data Structure:** Trie (Prefix Tree)
- **Deployment:** Ready for GitHub Pages

## 🚀 Quick Start
No installation required! Just open `index.html` in your web browser.

1. Clone the repository:
   \`\`\`bash
   git clone https://github.com/yourusername/FastSearch-Trie.git
   \`\`\`
2. Open `index.html` in Chrome/Firefox/Safari.

## 🧠 Technical Learnings
- **Time Complexity Optimization:** Replaced standard `Array.filter()` (`O(N*M)`) with a Trie traversal `O(L)`, significantly optimizing search performance for large dictionaries.
- **Space Complexity:** Used shared nodes for common prefixes to minimize memory usage compared to storing full strings in an array.
