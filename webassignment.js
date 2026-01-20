// Student Profile System - Web Assignment
// This script handles the interactive functionality of the student profile

// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Get DOM elements
    const statusValue = document.getElementById('status-value');
    const statusText = document.getElementById('status-text');
    const courseValue = document.getElementById('course-value');
    const loginBtn = document.getElementById('login-btn');
    const logoutBtn = document.getElementById('logout-btn');
    const changeBtn = document.getElementById('change-btn');
    const notification = document.getElementById('notification');
    const notificationText = document.getElementById('notification-text');
    
    // Application state
    let isLoggedIn = false;
    let currentCourseIndex = 0;
    const courses = [
        "Web Development", 
        "UI Design", 
        "Data Science", 
        "Mobile App Development", 
        "Cyber Security"
    ];
    
    // Function to update status display
    function updateStatus(isOnline) {
        if (isOnline) {
            // Change to online status (green)
            statusValue.classList.remove('status-offline');
            statusValue.classList.add('status-online');
            statusText.textContent = 'Online';
        } else {
            // Change to offline status (red)
            statusValue.classList.remove('status-online');
            statusValue.classList.add('status-offline');
            statusText.textContent = 'Offline';
        }
    }
    
    // Function to show notification message
    function showNotification(message) {
        notificationText.textContent = message;
        notification.style.display = 'flex';
        
        // Hide notification after 3 seconds
        setTimeout(() => {
            notification.style.display = 'none';
        }, 3000);
    }
    
    // Login button click handler
    loginBtn.addEventListener('click', function() {
        if (!isLoggedIn) {
            isLoggedIn = true;
            updateStatus(true);
            
            // Update button states
            loginBtn.disabled = true;
            logoutBtn.disabled = false;
            
            // Show success notification
            showNotification("Login successful! Status changed to Online (Green)");
            
            // Log to console for debugging
            console.log("User logged in. Status: Online");
        }
    });
    
    // Logout button click handler
    logoutBtn.addEventListener('click', function() {
        if (isLoggedIn) {
            isLoggedIn = false;
            updateStatus(false);
            
            // Update button states
            loginBtn.disabled = false;
            logoutBtn.disabled = true;
            
            // Show success notification
            showNotification("Logout successful! Status changed to Offline (Red)");
            
            // Log to console for debugging
            console.log("User logged out. Status: Offline");
        }
    });
    
    // Change course button click handler
    changeBtn.addEventListener('click', function() {
        // Move to next course in the array
        currentCourseIndex = (currentCourseIndex + 1) % courses.length;
        
        // Update course display
        const newCourse = courses[currentCourseIndex];
        courseValue.textContent = newCourse;
        
        // Show notification
        showNotification(`Course changed to: ${newCourse}`);
        
        // Log to console for debugging
        console.log(`Course changed to: ${newCourse}`);
        
        // Special message for UI Design course
        if (newCourse === "UI Design") {
            console.log("UI Design course selected - Focus on user interface design principles");
        }
    });
    
    // Initialize button states
    logoutBtn.disabled = true;
    
    // Log initial state to console
    console.log("Student Profile System initialized");
    console.log("Initial course:", courses[currentCourseIndex]);
    console.log("Initial status: Offline");
    
    // Add keyboard shortcuts for accessibility
    document.addEventListener('keydown', function(event) {
        // Ctrl+L or Cmd+L for login
        if ((event.ctrlKey || event.metaKey) && event.key === 'l') {
            event.preventDefault();
            if (!isLoggedIn) loginBtn.click();
        }
        
        // Ctrl+O or Cmd+O for logout
        if ((event.ctrlKey || event.metaKey) && event.key === 'o') {
            event.preventDefault();
            if (isLoggedIn) logoutBtn.click();
        }
        
        // Ctrl+C or Cmd+C for change course
        if ((event.ctrlKey || event.metaKey) && event.key === 'c') {
            event.preventDefault();
            changeBtn.click();
        }
    });
});
