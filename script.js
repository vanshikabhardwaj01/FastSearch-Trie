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

const dictionary = [
    // Technology & CS Terms
    "algorithm", "application", "apple", "api", "array", "architecture", "artificial intelligence", "agile",
    "binary", "boolean", "byte", "backend", "bandwidth", "bug", "build", "blockchain", "bootstrap",
    "cache", "compiler", "cpu", "cloud", "component", "cluster", "code", "cybersecurity", "c++", "c#",
    "database", "debug", "deployment", "docker", "domain", "data", "design", "django", "devops",
    "encryption", "exception", "ethernet", "endpoint", "execute", "engine", "express.js", "elastic",
    "framework", "function", "frontend", "firewall", "file", "format", "flask", "flutter", "firebase",
    "github", "gateway", "graph", "gui", "gigabyte", "generate", "golang", "graphql", "google",
    "hardware", "hash", "host", "html", "http", "heap", "hexadecimal", "hadoop", "heroku",
    "interface", "integer", "iteration", "ip", "index", "instance", "ios", "iot", "infrastructure",
    "javascript", "json", "java", "join", "kernel", "kubernetes", "key", "kotlin", "kafka",
    "linux", "loop", "latency", "logic", "library", "load", "local", "laravel", "lambda",
    "machine", "memory", "module", "malware", "method", "model", "mongodb", "microservices", "mysql",
    "network", "node", "null", "namespace", "number", "native", "next.js", "nginx", "nosql",
    "object", "operating", "output", "open", "option", "operator", "oracle", "oauth",
    "python", "protocol", "packet", "parameter", "pointer", "port", "postgresql", "php", "perl",
    "query", "queue", "quota", "quote", "quantum",
    "router", "runtime", "ram", "react", "rest", "ruby", "request", "redis", "rust", "redux",
    "software", "server", "sql", "syntax", "system", "script", "string", "spring", "swift", "scala",
    "token", "thread", "terminal", "tcp", "type", "tree", "trie", "typescript", "tailwind",
    "unix", "url", "user", "ui", "ux", "update", "upload", "ubuntu",
    "variable", "virtual", "void", "vpn", "version", "value", "vue.js", "vim",
    "web", "window", "wrapper", "xml", "yaml", "zip",
    
    // Global Cities
    "new york", "new delhi", "new orleans", "newcastle", "newark", "newport", "nairobi", "naples",
    "tokyo", "toronto", "taipei", "tehran", "toulouse", "tampa", "tbilisi", "tucson",
    "london", "los angeles", "lisbon", "lima", "lagos", "lyon", "leeds", "lahore",
    "paris", "prague", "portland", "phoenix", "perth", "pune", "pretoria", "panama",
    "mumbai", "madrid", "melbourne", "montreal", "miami", "manila", "munich", "milan",
    "sydney", "seoul", "san francisco", "singapore", "sao paulo", "seattle", "stockholm", "shanghai",
    
    // Famous Movies
    "the matrix", "the godfather", "the dark knight", "the lord of the rings", "the avengers", "the terminator",
    "star wars", "star trek", "spiderman", "superman", "shrek", "spirited away", "schindler's list",
    "inception", "interstellar", "iron man", "indiana jones", "it", "inglourious basterds",
    "avatar", "alien", "avengers", "american psycho", "apollo 13", "aladdin", "aquaman",
    "jurassic park", "jaws", "joker", "john wick", "jumanji", "django unchained", "dune"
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
