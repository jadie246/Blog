// Blog posts data
const blogPosts = [
    {
        id: 1,
        title: "Introduction to Artificial Intelligence",
        excerpt: "Explore the fascinating world of AI and its applications in modern technology. Learn about machine learning, neural networks, and the future of intelligent systems.",
        content: `
            <h2>What is Artificial Intelligence?</h2>
            <p>Artificial Intelligence (AI) represents one of the most exciting frontiers in modern technology. At its core, AI is the simulation of human intelligence in machines that are programmed to think and learn like humans.</p>
            
            <h3>Key Components of AI</h3>
            <p>AI encompasses several key areas:</p>
            <ul>
                <li><strong>Machine Learning:</strong> Algorithms that improve automatically through experience</li>
                <li><strong>Neural Networks:</strong> Computing systems inspired by biological neural networks</li>
                <li><strong>Natural Language Processing:</strong> The ability of computers to understand human language</li>
                <li><strong>Computer Vision:</strong> Enabling machines to interpret and understand visual information</li>
            </ul>

            <h3>Getting Started with AI</h3>
            <p>If you're interested in diving into AI development, here's a simple Python example using scikit-learn:</p>
            
            <pre><code class="language-python">
from sklearn.linear_model import LinearRegression
import numpy as np

# Sample data
X = np.array([[1], [2], [3], [4], [5]])
y = np.array([2, 4, 6, 8, 10])

# Create and train the model
model = LinearRegression()
model.fit(X, y)

# Make predictions
prediction = model.predict([[6]])
print(f"Prediction for input 6: {prediction[0]}")
            </code></pre>

            <h3>The Future of AI</h3>
            <p>As we look toward the future, AI continues to evolve rapidly. From autonomous vehicles to personalized medicine, the applications are limitless. The key is to approach AI development responsibly, considering ethical implications and ensuring that these powerful tools benefit humanity as a whole.</p>
        `,
        date: "2024-01-15",
        tags: ["AI", "Machine Learning", "Technology", "Python"],
        readTime: "5 min read",
        featured: true
    },
    {
        id: 2,
        title: "How to Build a Portfolio Website",
        excerpt: "Step-by-step guide to creating a stunning portfolio website that showcases your skills and projects effectively. Learn modern web development techniques.",
        content: `
            <h2>Why You Need a Portfolio Website</h2>
            <p>In today's digital age, having a professional portfolio website is essential for any developer or creative professional. It serves as your digital business card and showcases your skills, projects, and personality to potential employers or clients.</p>

            <h3>Planning Your Portfolio</h3>
            <p>Before diving into code, it's important to plan your portfolio structure:</p>
            <ul>
                <li>Define your target audience</li>
                <li>Choose your best projects to showcase</li>
                <li>Plan your site structure and navigation</li>
                <li>Select a color scheme and design style</li>
            </ul>

            <h3>Essential Technologies</h3>
            <p>For a modern portfolio website, you'll want to use:</p>
            
            <pre><code class="language-html">
&lt;!DOCTYPE html&gt;
&lt;html lang="en"&gt;
&lt;head&gt;
    &lt;meta charset="UTF-8"&gt;
    &lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;
    &lt;title&gt;Your Name - Portfolio&lt;/title&gt;
    &lt;link rel="stylesheet" href="styles.css"&gt;
&lt;/head&gt;
&lt;body&gt;
    &lt;header&gt;
        &lt;nav&gt;
            &lt;ul&gt;
                &lt;li&gt;&lt;a href="#home"&gt;Home&lt;/a&gt;&lt;/li&gt;
                &lt;li&gt;&lt;a href="#about"&gt;About&lt;/a&gt;&lt;/li&gt;
                &lt;li&gt;&lt;a href="#projects"&gt;Projects&lt;/a&gt;&lt;/li&gt;
                &lt;li&gt;&lt;a href="#contact"&gt;Contact&lt;/a&gt;&lt;/li&gt;
            &lt;/ul&gt;
        &lt;/nav&gt;
    &lt;/header&gt;
&lt;/body&gt;
&lt;/html&gt;
            </code></pre>

            <h3>Making It Responsive</h3>
            <p>Responsive design is crucial. Here's a CSS example for mobile-first design:</p>

            <pre><code class="language-css">
/* Mobile First Approach */
.container {
    width: 100%;
    padding: 0 1rem;
}

/* Tablet */
@media (min-width: 768px) {
    .container {
        max-width: 750px;
        margin: 0 auto;
    }
}

/* Desktop */
@media (min-width: 1024px) {
    .container {
        max-width: 1200px;
    }
}
            </code></pre>

            <h3>Adding Interactivity</h3>
            <p>JavaScript can enhance user experience with smooth scrolling, animations, and dynamic content loading. Remember to keep it accessible and performant!</p>
        `,
        date: "2024-01-10",
        tags: ["Web Development", "HTML", "CSS", "JavaScript", "Portfolio"],
        readTime: "8 min read",
        featured: true
    },
    {
        id: 3,
        title: "Modern JavaScript ES6+ Features",
        excerpt: "Discover the powerful features introduced in ES6 and beyond. From arrow functions to async/await, learn how to write cleaner, more efficient JavaScript code.",
        content: `
            <h2>Evolution of JavaScript</h2>
            <p>JavaScript has evolved tremendously since ES6 (ECMAScript 2015). These modern features have made JavaScript more powerful, readable, and enjoyable to work with.</p>

            <h3>Arrow Functions</h3>
            <p>Arrow functions provide a more concise syntax for writing functions:</p>

            <pre><code class="language-javascript">
// Traditional function
function add(a, b) {
    return a + b;
}

// Arrow function
const add = (a, b) => a + b;

// With array methods
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(n => n * 2);
console.log(doubled); // [2, 4, 6, 8, 10]
            </code></pre>

            <h3>Destructuring Assignment</h3>
            <p>Extract values from arrays and objects more elegantly:</p>

            <pre><code class="language-javascript">
// Array destructuring
const [first, second, ...rest] = [1, 2, 3, 4, 5];
console.log(first); // 1
console.log(rest);  // [3, 4, 5]

// Object destructuring
const person = { name: 'Alex', age: 25, city: 'San Francisco' };
const { name, age } = person;
console.log(name); // 'Alex'
            </code></pre>

            <h3>Template Literals</h3>
            <p>Create strings with embedded expressions:</p>

            <pre><code class="language-javascript">
const name = 'Alex';
const age = 25;

// Template literal
const greeting = \`Hello, my name is \${name} and I'm \${age} years old.\`;
console.log(greeting);

// Multi-line strings
const html = \`
    &lt;div class="card"&gt;
        &lt;h2&gt;\${name}&lt;/h2&gt;
        &lt;p&gt;Age: \${age}&lt;/p&gt;
    &lt;/div&gt;
\`;
            </code></pre>

            <h3>Async/Await</h3>
            <p>Handle asynchronous operations more elegantly:</p>

            <pre><code class="language-javascript">
// Using async/await
async function fetchUserData(userId) {
    try {
        const response = await fetch(\`/api/users/\${userId}\`);
        const userData = await response.json();
        return userData;
    } catch (error) {
        console.error('Error fetching user data:', error);
        throw error;
    }
}

// Usage
async function displayUser() {
    const user = await fetchUserData(123);
    console.log(user);
}
            </code></pre>

            <h3>Modules</h3>
            <p>Organize your code with ES6 modules:</p>

            <pre><code class="language-javascript">
// math.js
export const add = (a, b) => a + b;
export const multiply = (a, b) => a * b;
export default function subtract(a, b) {
    return a - b;
}

// main.js
import subtract, { add, multiply } from './math.js';

console.log(add(5, 3));      // 8
console.log(multiply(4, 2)); // 8
console.log(subtract(10, 3)); // 7
            </code></pre>
        `,
        date: "2024-01-05",
        tags: ["JavaScript", "ES6", "Programming", "Web Development"],
        readTime: "6 min read",
        featured: true
    },
    {
        id: 4,
        title: "Getting Started with React Hooks",
        excerpt: "Learn how React Hooks revolutionized functional components. Understand useState, useEffect, and custom hooks with practical examples.",
        content: `
            <h2>Introduction to React Hooks</h2>
            <p>React Hooks were introduced in React 16.8 as a way to use state and other React features in functional components. They've fundamentally changed how we write React applications.</p>

            <h3>useState Hook</h3>
            <p>The useState hook lets you add state to functional components:</p>

            <pre><code class="language-javascript">
import React, { useState } from 'react';

function Counter() {
    const [count, setCount] = useState(0);

    return (
        &lt;div&gt;
            &lt;p&gt;You clicked {count} times&lt;/p&gt;
            &lt;button onClick={() => setCount(count + 1)}&gt;
                Click me
            &lt;/button&gt;
        &lt;/div&gt;
    );
}
            </code></pre>

            <h3>useEffect Hook</h3>
            <p>useEffect lets you perform side effects in functional components:</p>

            <pre><code class="language-javascript">
import React, { useState, useEffect } from 'react';

function UserProfile({ userId }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchUser() {
            try {
                const response = await fetch(\`/api/users/\${userId}\`);
                const userData = await response.json();
                setUser(userData);
            } catch (error) {
                console.error('Error fetching user:', error);
            } finally {
                setLoading(false);
            }
        }

        fetchUser();
    }, [userId]); // Dependency array

    if (loading) return &lt;div&gt;Loading...&lt;/div&gt;;
    if (!user) return &lt;div&gt;User not found&lt;/div&gt;;

    return (
        &lt;div&gt;
            &lt;h2&gt;{user.name}&lt;/h2&gt;
            &lt;p&gt;{user.email}&lt;/p&gt;
        &lt;/div&gt;
    );
}
            </code></pre>

            <h3>Custom Hooks</h3>
            <p>Create your own hooks to reuse stateful logic:</p>

            <pre><code class="language-javascript">
// Custom hook for API calls
function useApi(url) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchData() {
            try {
                setLoading(true);
                const response = await fetch(url);
                const result = await response.json();
                setData(result);
            } catch (err) {
                setError(err);
            } finally {
                setLoading(false);
            }
        }

        fetchData();
    }, [url]);

    return { data, loading, error };
}

// Using the custom hook
function PostList() {
    const { data: posts, loading, error } = useApi('/api/posts');

    if (loading) return &lt;div&gt;Loading posts...&lt;/div&gt;;
    if (error) return &lt;div&gt;Error: {error.message}&lt;/div&gt;;

    return (
        &lt;ul&gt;
            {posts.map(post => (
                &lt;li key={post.id}&gt;{post.title}&lt;/li&gt;
            ))}
        &lt;/ul&gt;
    );
}
            </code></pre>
        `,
        date: "2023-12-28",
        tags: ["React", "Hooks", "JavaScript", "Frontend"],
        readTime: "7 min read",
        featured: false
    },
    {
        id: 5,
        title: "CSS Grid vs Flexbox: When to Use Which",
        excerpt: "Understanding the differences between CSS Grid and Flexbox. Learn when to use each layout method for optimal web design results.",
        content: `
            <h2>Layout Wars: Grid vs Flexbox</h2>
            <p>CSS Grid and Flexbox are both powerful layout systems, but they serve different purposes. Understanding when to use each one is crucial for effective web design.</p>

            <h3>Flexbox: One-Dimensional Layout</h3>
            <p>Flexbox is designed for one-dimensional layouts - either rows or columns:</p>

            <pre><code class="language-css">
.flex-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
}

.flex-item {
    flex: 1; /* Grow to fill available space */
}

/* Responsive navigation */
.nav {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
}

@media (max-width: 768px) {
    .nav {
        flex-direction: column;
    }
}
            </code></pre>

            <h3>CSS Grid: Two-Dimensional Layout</h3>
            <p>CSS Grid excels at two-dimensional layouts with rows and columns:</p>

            <pre><code class="language-css">
.grid-container {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    grid-gap: 2rem;
    padding: 2rem;
}

/* Complex layout example */
.page-layout {
    display: grid;
    grid-template-areas: 
        "header header header"
        "sidebar main aside"
        "footer footer footer";
    grid-template-columns: 200px 1fr 200px;
    grid-template-rows: auto 1fr auto;
    min-height: 100vh;
}

.header { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main { grid-area: main; }
.aside { grid-area: aside; }
.footer { grid-area: footer; }
            </code></pre>

            <h3>When to Use Flexbox</h3>
            <ul>
                <li>Navigation bars and menus</li>
                <li>Centering content</li>
                <li>Distributing space between items</li>
                <li>Simple component layouts</li>
                <li>When you need items to wrap</li>
            </ul>

            <h3>When to Use CSS Grid</h3>
            <ul>
                <li>Page layouts with multiple sections</li>
                <li>Card-based designs</li>
                <li>Complex, two-dimensional layouts</li>
                <li>When you need precise control over placement</li>
                <li>Overlapping elements</li>
            </ul>

            <h3>Combining Both</h3>
            <p>Often, the best approach is to use both together:</p>

            <pre><code class="language-css">
/* Grid for overall page layout */
.page {
    display: grid;
    grid-template-columns: 1fr 3fr;
    gap: 2rem;
}

/* Flexbox for component internals */
.card {
    display: flex;
    flex-direction: column;
    padding: 1rem;
    border-radius: 8px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
}

.card-content {
    flex: 1; /* Grow to fill available space */
}
            </code></pre>
        `,
        date: "2023-12-20",
        tags: ["CSS", "Layout", "Grid", "Flexbox", "Web Design"],
        readTime: "5 min read",
        featured: false
    },
    {
        id: 6,
        title: "Node.js Best Practices for 2024",
        excerpt: "Essential Node.js best practices for building scalable and maintainable server-side applications. Security, performance, and code organization tips.",
        content: `
            <h2>Node.js in 2024</h2>
            <p>Node.js continues to be a popular choice for server-side development. Here are the essential best practices to follow for building robust applications in 2024.</p>

            <h3>Project Structure</h3>
            <p>Organize your Node.js project with a clear structure:</p>

            <pre><code class="language-javascript">
// Recommended folder structure
project/
├── src/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── services/
│   └── utils/
├── tests/
├── config/
├── public/
└── package.json
            </code></pre>

            <h3>Environment Configuration</h3>
            <p>Use environment variables for configuration:</p>

            <pre><code class="language-javascript">
// config/database.js
const config = {
    development: {
        host: process.env.DB_HOST || 'localhost',
        port: process.env.DB_PORT || 5432,
        database: process.env.DB_NAME || 'myapp_dev',
        username: process.env.DB_USER || 'postgres',
        password: process.env.DB_PASS || 'password'
    },
    production: {
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        database: process.env.DB_NAME,
        username: process.env.DB_USER,
        password: process.env.DB_PASS,
        ssl: true
    }
};

module.exports = config[process.env.NODE_ENV || 'development'];
            </code></pre>

            <h3>Error Handling</h3>
            <p>Implement proper error handling throughout your application:</p>

            <pre><code class="language-javascript">
// middleware/errorHandler.js
const errorHandler = (err, req, res, next) => {
    console.error(err.stack);

    // Mongoose validation error
    if (err.name === 'ValidationError') {
        const errors = Object.values(err.errors).map(e => e.message);
        return res.status(400).json({
            success: false,
            message: 'Validation Error',
            errors
        });
    }

    // JWT error
    if (err.name === 'JsonWebTokenError') {
        return res.status(401).json({
            success: false,
            message: 'Invalid token'
        });
    }

    // Default error
    res.status(err.statusCode || 500).json({
        success: false,
        message: err.message || 'Server Error'
    });
};

module.exports = errorHandler;
            </code></pre>

            <h3>Security Best Practices</h3>
            <p>Implement essential security measures:</p>

            <pre><code class="language-javascript">
const express = require('express');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const mongoSanitize = require('express-mongo-sanitize');

const app = express();

// Security middleware
app.use(helmet()); // Set security headers
app.use(mongoSanitize()); // Prevent NoSQL injection

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
    message: 'Too many requests from this IP'
});
app.use('/api/', limiter);

// Input validation
const { body, validationResult } = require('express-validator');

app.post('/api/users', [
    body('email').isEmail().normalizeEmail(),
    body('password').isLength({ min: 8 }).matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/),
], (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    // Process valid input
});
            </code></pre>

            <h3>Performance Optimization</h3>
            <p>Optimize your Node.js application for better performance:</p>

            <pre><code class="language-javascript">
// Use compression
const compression = require('compression');
app.use(compression());

// Caching with Redis
const redis = require('redis');
const client = redis.createClient();

const cache = (duration) => {
    return async (req, res, next) => {
        const key = req.originalUrl;
        const cached = await client.get(key);
        
        if (cached) {
            return res.json(JSON.parse(cached));
        }
        
        res.sendResponse = res.json;
        res.json = (body) => {
            client.setex(key, duration, JSON.stringify(body));
            res.sendResponse(body);
        };
        
        next();
    };
};

// Use caching middleware
app.get('/api/posts', cache(300), async (req, res) => {
    const posts = await Post.find();
    res.json(posts);
});
            </code></pre>
        `,
        date: "2023-12-15",
        tags: ["Node.js", "Backend", "JavaScript", "Best Practices", "Security"],
        readTime: "9 min read",
        featured: false
    }
];

// DOM elements
let currentPosts = [...blogPosts];
let currentPage = 1;
const postsPerPage = 6;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeTheme();
    initializeNavigation();
    initializeCurrentYear();
    
    // Page-specific initializations
    const currentPage = getCurrentPage();
    
    switch(currentPage) {
        case 'index':
            initializeHomePage();
            break;
        case 'blog':
            initializeBlogPage();
            break;
        case 'contact':
            initializeContactForm();
            break;
    }
});

// Theme Management
function initializeTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('theme') || 'light';
    
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
    
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        const icon = themeToggle.querySelector('i');
        icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
}

// Navigation
function initializeNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close menu when clicking on a link
        navMenu.addEventListener('click', (e) => {
            if (e.target.classList.contains('nav-link')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }
}

// Utility Functions
function getCurrentPage() {
    const path = window.location.pathname;
    const page = path.split('/').pop().split('.')[0];
    return page || 'index';
}

function initializeCurrentYear() {
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Home Page
function initializeHomePage() {
    loadFeaturedPosts();
}

function loadFeaturedPosts() {
    const featuredPostsContainer = document.getElementById('featuredPosts');
    if (!featuredPostsContainer) return;
    
    const featuredPosts = blogPosts.filter(post => post.featured).slice(0, 3);
    
    featuredPostsContainer.innerHTML = featuredPosts.map(post => `
        <article class="post-card" onclick="openPost(${post.id})">
            <div class="post-meta">
                <span><i class="fas fa-calendar"></i> ${formatDate(post.date)}</span>
                <span><i class="fas fa-clock"></i> ${post.readTime}</span>
            </div>
            <h3>${post.title}</h3>
            <p>${post.excerpt}</p>
            <div class="post-tags">
                ${post.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
            </div>
        </article>
    `).join('');
}

// Blog Page
function initializeBlogPage() {
    loadBlogPosts();
    initializeBlogSearch();
    initializeBlogFilters();
    initializePostModal();
}

function loadBlogPosts() {
    const blogGrid = document.getElementById('blogGrid');
    if (!blogGrid) return;
    
    const startIndex = (currentPage - 1) * postsPerPage;
    const endIndex = startIndex + postsPerPage;
    const postsToShow = currentPosts.slice(startIndex, endIndex);
    
    if (postsToShow.length === 0) {
        blogGrid.innerHTML = `
            <div class="no-posts">
                <i class="fas fa-search"></i>
                <h3>No posts found</h3>
                <p>Try adjusting your search or filter criteria.</p>
            </div>
        `;
        return;
    }
    
    blogGrid.innerHTML = postsToShow.map(post => `
        <article class="post-card" onclick="openPost(${post.id})">
            <div class="post-meta">
                <span><i class="fas fa-calendar"></i> ${formatDate(post.date)}</span>
                <span><i class="fas fa-clock"></i> ${post.readTime}</span>
            </div>
            <h3>${post.title}</h3>
            <p>${post.excerpt}</p>
            <div class="post-tags">
                ${post.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
            </div>
        </article>
    `).join('');
    
    updatePagination();
}

function initializeBlogSearch() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;
    
    searchInput.addEventListener('input', debounce((e) => {
        const searchTerm = e.target.value.toLowerCase();
        filterPosts(searchTerm);
    }, 300));
}

function initializeBlogFilters() {
    const filterTags = document.getElementById('filterTags');
    if (!filterTags) return;
    
    // Get all unique tags
    const allTags = [...new Set(blogPosts.flatMap(post => post.tags))];
    
    filterTags.innerHTML = `
        <span class="filter-tag active" data-tag="all">All</span>
        ${allTags.map(tag => `<span class="filter-tag" data-tag="${tag}">${tag}</span>`).join('')}
    `;
    
    // Add click event listeners
    filterTags.addEventListener('click', (e) => {
        if (e.target.classList.contains('filter-tag')) {
            // Update active state
            filterTags.querySelectorAll('.filter-tag').forEach(tag => {
                tag.classList.remove('active');
            });
            e.target.classList.add('active');
            
            // Filter posts
            const selectedTag = e.target.dataset.tag;
            filterPostsByTag(selectedTag);
        }
    });
}

function filterPosts(searchTerm) {
    currentPosts = blogPosts.filter(post => 
        post.title.toLowerCase().includes(searchTerm) ||
        post.excerpt.toLowerCase().includes(searchTerm) ||
        post.tags.some(tag => tag.toLowerCase().includes(searchTerm))
    );
    currentPage = 1;
    loadBlogPosts();
}

function filterPostsByTag(tag) {
    if (tag === 'all') {
        currentPosts = [...blogPosts];
    } else {
        currentPosts = blogPosts.filter(post => post.tags.includes(tag));
    }
    currentPage = 1;
    loadBlogPosts();
}

function updatePagination() {
    const pagination = document.getElementById('pagination');
    if (!pagination) return;
    
    const totalPages = Math.ceil(currentPosts.length / postsPerPage);
    
    if (totalPages <= 1) {
        pagination.innerHTML = '';
        return;
    }
    
    let paginationHTML = '';
    
    // Previous button
    if (currentPage > 1) {
        paginationHTML += `<button class="pagination-btn" onclick="changePage(${currentPage - 1})">Previous</button>`;
    }
    
    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        const activeClass = i === currentPage ? 'active' : '';
        paginationHTML += `<button class="pagination-btn ${activeClass}" onclick="changePage(${i})">${i}</button>`;
    }
    
    // Next button
    if (currentPage < totalPages) {
        paginationHTML += `<button class="pagination-btn" onclick="changePage(${currentPage + 1})">Next</button>`;
    }
    
    pagination.innerHTML = paginationHTML;
}

function changePage(page) {
    currentPage = page;
    loadBlogPosts();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Post Modal
function initializePostModal() {
    const modal = document.getElementById('postModal');
    const modalClose = document.getElementById('modalClose');
    
    if (modalClose) {
        modalClose.addEventListener('click', closePostModal);
    }
    
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closePostModal();
            }
        });
    }
    
    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closePostModal();
        }
    });
}

function openPost(postId) {
    const post = blogPosts.find(p => p.id === postId);
    if (!post) return;
    
    const modal = document.getElementById('postModal');
    const modalBody = document.getElementById('modalBody');
    
    if (!modal || !modalBody) return;
    
    modalBody.innerHTML = `
        <h1>${post.title}</h1>
        <div class="post-meta">
            <span><i class="fas fa-calendar"></i> ${formatDate(post.date)}</span>
            <span><i class="fas fa-clock"></i> ${post.readTime}</span>
            <div class="post-tags">
                ${post.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
            </div>
        </div>
        <div class="post-content">
            ${post.content}
        </div>
    `;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Highlight code blocks
    if (typeof Prism !== 'undefined') {
        Prism.highlightAll();
    }
}

function closePostModal() {
    const modal = document.getElementById('postModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Contact Form
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', handleContactSubmit);
}

function handleContactSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    // Simulate form submission
    const submitButton = e.target.querySelector('button[type="submit"]');
    const originalText = submitButton.innerHTML;
    
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitButton.disabled = true;
    
    setTimeout(() => {
        // Show success message
        const formSuccess = document.getElementById('formSuccess');
        const contactForm = document.getElementById('contactForm');
        
        if (formSuccess && contactForm) {
            contactForm.style.display = 'none';
            formSuccess.classList.add('active');
        }
        
        // Reset form after 5 seconds
        setTimeout(() => {
            if (formSuccess && contactForm) {
                formSuccess.classList.remove('active');
                contactForm.style.display = 'flex';
                contactForm.reset();
                submitButton.innerHTML = originalText;
                submitButton.disabled = false;
            }
        }, 5000);
    }, 2000);
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Smooth scrolling for anchor links
document.addEventListener('click', (e) => {
    if (e.target.matches('a[href^="#"]')) {
        e.preventDefault();
        const targetId = e.target.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
});

// Add fade-in animation to elements when they come into view
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.post-card, .skill-card, .project-card, .about-card');
    animatedElements.forEach(el => observer.observe(el));
});


// Export functions for global access
window.openPost = openPost;
window.changePage = changePage;