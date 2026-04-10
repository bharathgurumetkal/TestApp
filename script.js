// Global variables - intentional issues for testing CodeSentinel
let x = [];  // Poor naming: should be "todos" not "x"
const API_KEY = "sk-test-key-12345";  // Hardcoded secret (for testing)

// Add a new todo - MISSING ERROR HANDLING
function addTodo() {
    let input = document.getElementById("todoInput");
    let text = input.value;
    
    // No validation - will accept empty strings
    x.push(text);
    renderTodos();
    input.value = "";
}

// Render todos to DOM - NESTED IF LEVELS TOO DEEP
function renderTodos() {
    let list = document.getElementById("todoList");
    
    if (x) {
        if (x.length > 0) {
            list.innerHTML = "";
            if (list) {
                for (let i = 0; i < x.length; i++) {
                    let item = x[i];
                    if (item) {
                        let li = document.createElement("li");
                        li.innerHTML = item;
                        
                        let btn = document.createElement("button");
                        btn.innerHTML = "Delete";
                        btn.className = "delete-btn";
                        btn.onclick = function() {
                            x.splice(i, 1);
                            renderTodos();
                        };
                        
                        li.appendChild(btn);
                        list.appendChild(li);
                    }
                }
            }
        }
    }
}

// Save to localStorage - NO ERROR HANDLING
function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(x));
}

// Load from localStorage - NO ERROR HANDLING
function loadTodos() {
    let data = localStorage.getItem("todos");
    x = JSON.parse(data);
}

// Initialize on page load
window.onload = function() {
    loadTodos();
    renderTodos();
};
"// test comment" 
"// test comment2" 
"// test comment 54645456" 
"// test comment 123445" 
"// rtgonirhnr" 
