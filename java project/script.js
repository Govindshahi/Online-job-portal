// In-memory database simulation
let jobSeekers = [
    {id: 1, name: "John Doe", email: "john@example.com", phone: "1234567890", skills: "Java, SQL", experience: 3, qualification: "Bachelor's"},
    {id: 2, name: "Jane Smith", email: "jane@example.com", phone: "0987654321", skills: "Python, Django", experience: 5, qualification: "Master's"}
];

let jobs = [
    {id: 1, company: "Tech Corp", title: "Java Developer", location: "New York", salary: "$80,000 - $100,000", type: "Full-time", requirements: "3+ years Java experience"},
    {id: 2, company: "Data Systems", title: "Python Developer", location: "San Francisco", salary: "$90,000 - $120,000", type: "Full-time", requirements: "Python, Django, 4+ years"},
    {id: 3, company: "WebSoft", title: "Frontend Developer", location: "Remote", salary: "$60,000 - $80,000", type: "Full-time", requirements: "React, JavaScript, CSS"}
];

let applications = [
    {id: 1, jobId: 1, seekerId: 1, status: "Pending"},
    {id: 2, jobId: 2, seekerId: 2, status: "Approved"}
];

let nextSeekerId = 3;
let nextJobId = 4;
let nextAppId = 3;

// Tab switching function
function showTab(event, tabName) {
    // Hide all tab contents
    document.querySelectorAll('.tab-content').forEach(tc => tc.classList.remove('active'));
    
    // Remove active class from all tabs
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    
    // Show selected tab content
    document.getElementById(tabName).classList.add('active');
    
    // Add active class to clicked tab
    event.target.classList.add('active');

    // Load data when switching to specific tabs
    if (tabName === 'viewJobs') loadJobs();
    if (tabName === 'applications') loadApplications();
    if (tabName === 'dashboard') loadDashboard();
}

// Show alert message
function showAlert(elementId, message, type) {
    const alert = document.getElementById(elementId);
    alert.className = `alert alert-${type} show`;
    alert.textContent = message;
    
    // Hide alert after 3 seconds
    setTimeout(() => {
        alert.classList.remove('show');
    }, 3000);
}

// Register Job Seeker
document.getElementById('registerForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('seekerEmail').value;
    
    // Check if email already exists
    if (jobSeekers.find(s => s.email === email)) {
        showAlert('registerAlert', 'Email already registered!', 'error');
        return;
    }
    
    const seeker = {
        id: nextSeekerId++,
        name: document.getElementById('seekerName').value,
        email: email,
        phone: document.getElementById('seekerPhone').value,
        skills: document.getElementById('seekerSkills').value,
        experience: parseInt(document.getElementById('seekerExp').value),
        qualification: document.getElementById('seekerQual').value
    };

    jobSeekers.push(seeker);
    showAlert('registerAlert', 'Registration successful! You can now apply for jobs.', 'success');
    this.reset();
});

// Post Job
document.getElementById('jobForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const job = {
        id: nextJobId++,
        company: document.getElementById('companyName').value,
        title: document.getElementById('jobTitle').value,
        location: document.getElementById('jobLocation').value,
        salary: document.getElementById('jobSalary').value,
        type: document.getElementById('jobType').value,
        requirements: document.getElementById('jobReq').value
    };

    jobs.push(job);
    showAlert('postJobAlert', 'Job posted successfully!', 'success');
    this.reset();
});

// Load Jobs in grid view
function loadJobs() {
    const grid = document.getElementById('jobsGrid');
    grid.innerHTML = '';

    if (jobs.length === 0) {
        grid.innerHTML = '<p>No jobs available at the moment.</p>';
        return;
    }

    jobs.forEach(job => {
        const card = document.createElement('div');
        card.className = 'job-card';
        card.innerHTML = `
            <h3>${job.title}</h3>
            <div class="company">${job.company}</div>
            <div class="details">📍 ${job.location}</div>
            <div class="details">💰 ${job.salary}</div>
            <div class="details">📋 ${job.requirements}</div>
            <span class="tag">${job.type}</span>
            <br><br>
            <button class="btn btn-success" onclick="applyForJob(${job.id})">Apply Now</button>
        `;
        grid.appendChild(card);
    });
}

// Apply for Job
function applyForJob(jobId) {
    const email = prompt('Enter your registered email:');
    
    if (!email) return;

    const seeker = jobSeekers.find(s => s.email === email);
    
    if (!seeker) {
        showAlert('viewJobsAlert', 'Email not found. Please register first!', 'error');
        return;
    }

    // Check if already applied
    const alreadyApplied = applications.find(a => a.jobId === jobId && a.seekerId === seeker.id);
    
    if (alreadyApplied) {
        showAlert('viewJobsAlert', 'You have already applied for this job!', 'error');
        return;
    }

    // Create new application
    applications.push({
        id: nextAppId++,
        jobId: jobId,
        seekerId: seeker.id,
        status: 'Pending'
    });

    showAlert('viewJobsAlert', 'Application submitted successfully!', 'success');
}

// Load Applications
function loadApplications() {
    const tbody = document.getElementById('applicationsBody');
    tbody.innerHTML = '';

    if (applications.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;">No applications found.</td></tr>';
        return;
    }

    applications.forEach(app => {
        const job = jobs.find(j => j.id === app.jobId);
        const seeker = jobSeekers.find(s => s.id === app.seekerId);
        
        if (job && seeker) {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${app.id}</td>
                <td>${job.title}</td>
                <td>${seeker.name}</td>
                <td>${seeker.email}</td>
                <td><span class="status-badge status-${app.status.toLowerCase()}">${app.status}</span></td>
                <td>
                    ${app.status === 'Pending' ? `
                        <button class="btn" onclick="updateStatus(${app.id}, 'Approved')">Approve</button>
                        <button class="btn btn-secondary" onclick="updateStatus(${app.id}, 'Rejected')">Reject</button>
                    ` : '<span style="color: #999;">No actions</span>'}
                </td>
            `;
            tbody.appendChild(row);
        }
    });
}

// Update Application Status
function updateStatus(appId, status) {
    const app = applications.find(a => a.id === appId);
    
    if (app) {
        app.status = status;
        showAlert('applicationsAlert', `Application ${status.toLowerCase()} successfully!`, 'success');
        loadApplications();
        
        // Update dashboard if it's visible
        const dashboardTab = document.getElementById('dashboard');
        if (dashboardTab.classList.contains('active')) {
            loadDashboard();
        }
    }
}

// Load Dashboard
function loadDashboard() {
    // Update statistics
    document.getElementById('totalJobs').textContent = jobs.length;
    document.getElementById('totalSeekers').textContent = jobSeekers.length;
    document.getElementById('totalApplications').textContent = applications.length;
    document.getElementById('pendingApplications').textContent = 
        applications.filter(a => a.status === 'Pending').length;

    // Load recent jobs table
    const tbody = document.getElementById('recentJobsBody');
    tbody.innerHTML = '';
    
    // Show last 5 jobs
    const recentJobs = jobs.slice(-5).reverse();
    
    if (recentJobs.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;">No jobs posted yet.</td></tr>';
        return;
    }
    
    recentJobs.forEach(job => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${job.company}</td>
            <td>${job.title}</td>
            <td>${job.location}</td>
            <td><span class="tag">${job.type}</span></td>
            <td>${job.salary}</td>
        `;
        tbody.appendChild(row);
    });
}

// Initial load when page loads
window.addEventListener('DOMContentLoaded', function() {
    loadJobs();
    loadDashboard();
});
