class TrieNode {
    constructor() {
        this.children = {};
        this.isEndOfWord = false;
    }
}

class Trie {
    constructor() {
        this.root = new TrieNode();
        this.wordCount = 0;
    }

    insert(word) {
        let current = this.root;
        for (let char of word.toLowerCase()) {
            if (!current.children[char]) {
                current.children[char] = new TrieNode();
            }
            current = current.children[char];
        }
        if (!current.isEndOfWord) {
            current.isEndOfWord = true;
            this.wordCount++;
        }
    }

    searchPrefix(prefix) {
        let current = this.root;
        for (let char of prefix.toLowerCase()) {
            if (!current.children[char]) {
                return null;
            }
            current = current.children[char];
        }
        return current;
    }

    getSuggestions(prefix) {
        const node = this.searchPrefix(prefix);
        if (!node) return [];

        const suggestions = [];
        this._dfs(node, prefix, suggestions);
        return suggestions;
    }

    _dfs(node, currentWord, suggestions) {
        if (suggestions.length >= 7) return; // Limit suggestions
        if (node.isEndOfWord) {
            suggestions.push(currentWord);
        }

        for (let char in node.children) {
            this._dfs(node.children[char], currentWord + char, suggestions);
        }
    }
}

// --- App Logic ---
const trie = new Trie();
const searchInput = document.getElementById('searchInput');
const suggestionsBox = document.getElementById('suggestionsBox');
const wordCountSpan = document.getElementById('wordCount');
const searchTimeSpan = document.getElementById('searchTime');

// Mock Dictionary
const dictionary = [
    "algorithm", "application", "apple", "api", "array", "architecture",
    "binary", "boolean", "byte", "backend", "bandwidth", "bug", "build",
    "cache", "compiler", "cpu", "cloud", "component", "cluster", "code",
    "database", "debug", "deployment", "docker", "domain", "data", "design",
    "encryption", "exception", "ethernet", "endpoint", "execute", "engine",
    "framework", "function", "frontend", "firewall", "file", "format",
    "github", "gateway", "graph", "gui", "gigabyte", "generate",
    "hardware", "hash", "host", "html", "http", "heap", "hexadecimal",
    "interface", "integer", "iteration", "ip", "index", "instance",
    "javascript", "json", "java", "join", "kernel", "kubernetes", "key",
    "linux", "loop", "latency", "logic", "library", "load", "local",
    "machine", "memory", "module", "malware", "method", "model",
    "network", "node", "null", "namespace", "number", "native",
    "object", "operating", "output", "open", "option", "operator",
    "python", "protocol", "packet", "parameter", "pointer", "port",
    "query", "queue", "quota", "quote", "router", "runtime", "ram", "react", "rest", "ruby", "request",
    "software", "server", "sql", "syntax", "system", "script", "string",
    "token", "thread", "terminal", "tcp", "type", "tree", "trie",
    "unix", "url", "user", "ui", "ux", "update", "upload",
    "variable", "virtual", "void", "vpn", "version", "value",
    "web", "window", "wrapper", "xml", "yaml", "zip"
];

// Load Dictionary
dictionary.forEach(word => trie.insert(word));
wordCountSpan.innerText = trie.wordCount;

searchInput.addEventListener('input', (e) => {
    const prefix = e.target.value.trim();
    
    if (prefix.length === 0) {
        suggestionsBox.classList.add('hidden');
        searchTimeSpan.innerText = '0ms';
        return;
    }

    const t0 = performance.now();
    const suggestions = trie.getSuggestions(prefix);
    const t1 = performance.now();
    
    searchTimeSpan.innerText = (t1 - t0).toFixed(2) + 'ms';

    if (suggestions.length > 0) {
        renderSuggestions(suggestions, prefix);
    } else {
        suggestionsBox.classList.add('hidden');
    }
});

function renderSuggestions(suggestions, prefix) {
    suggestionsBox.innerHTML = '';
    
    suggestions.forEach(word => {
        const div = document.createElement('div');
        div.className = 'suggestion-item';
        
        // Highlight the matched prefix
        const regularText = word.substring(prefix.length);
        div.innerHTML = `<i class="fa-solid fa-magnifying-glass search-icon" style="font-size: 0.9rem; margin-right: 15px;"></i> <span class="highlight">${prefix}</span>${regularText}`;
        
        div.addEventListener('click', () => {
            searchInput.value = word;
            suggestionsBox.classList.add('hidden');
        });
        
        suggestionsBox.appendChild(div);
    });
    
    suggestionsBox.classList.remove('hidden');
}

// Close suggestions when clicking outside
document.addEventListener('click', (e) => {
    if (!searchInput.contains(e.target) && !suggestionsBox.contains(e.target)) {
        suggestionsBox.classList.add('hidden');
    }
});
