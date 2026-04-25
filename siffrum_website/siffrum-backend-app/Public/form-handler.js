// Form Handler for Application Form
class FormHandler {
    constructor() {
        this.currentStep = 1;
        this.resumeFile = null;
        this.init();
    }
    
    init() {
        this.setupFileUpload();
        this.setupStepNavigation();
        this.setupFormSubmission();
    }
    
    setupFileUpload() {
        const fileInput = document.getElementById('resume');
        const dropArea = document.getElementById('resumeDropArea');
        const browseLink = document.getElementById('browseLink');
        
        if (!fileInput || !dropArea) return;
        
        // Click to upload
        if (browseLink) {
            browseLink.addEventListener('click', (e) => {
                e.preventDefault();
                fileInput.click();
            });
        }
        
        dropArea.addEventListener('click', () => fileInput.click());
        
        // Handle file selection
        fileInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                this.handleFileSelect(e.target.files[0]);
            }
        });
        
        // Drag and drop
        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
            dropArea.addEventListener(eventName, this.preventDefaults, false);
        });
        
        ['dragenter', 'dragover'].forEach(eventName => {
            dropArea.addEventListener(eventName, () => {
                dropArea.style.borderColor = '#7C3AED';
                dropArea.style.backgroundColor = 'rgba(124, 58, 237, 0.05)';
            }, false);
        });
        
        ['dragleave', 'drop'].forEach(eventName => {
            dropArea.addEventListener(eventName, () => {
                dropArea.style.borderColor = '';
                dropArea.style.backgroundColor = '';
            }, false);
        });
        
        dropArea.addEventListener('drop', (e) => {
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                this.handleFileSelect(files[0]);
            }
        }, false);
    }
    
    preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }
    
    handleFileSelect(file) {
        // Validate file
        const validTypes = ['application/pdf', 'application/msword', 
                          'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
        const maxSize = 5 * 1024 * 1024; // 5MB
        
        if (!validTypes.includes(file.type)) {
            alert('Please upload a PDF, DOC, or DOCX file.');
            return;
        }
        
        if (file.size > maxSize) {
            alert('File size must be less than 5MB.');
            return;
        }
        
        // Update UI
        const dropArea = document.getElementById('resumeDropArea');
        if (dropArea) {
            dropArea.innerHTML = `
                <i class="fas fa-check-circle" style="color: #10B981; font-size: 3rem;"></i>
                <p style="margin: 1rem 0; font-weight: 500;">${file.name}</p>
                <p class="file-info">${(file.size / 1024 / 1024).toFixed(2)} MB</p>
                <button class="btn-change" style="background: none; border: none; color: #7C3AED; cursor: pointer; margin-top: 0.5rem;">
                    Change File
                </button>
            `;
            
            // Add change file functionality
            const changeBtn = dropArea.querySelector('.btn-change');
            if (changeBtn) {
                changeBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    document.getElementById('resume').click();
                });
            }
        }
        
        // Store file
        this.resumeFile = file;
    }
    
    setupStepNavigation() {
        const nextBtn = document.getElementById('nextBtn');
        const prevBtn = document.getElementById('prevBtn');
        
        if (nextBtn) {
            nextBtn.addEventListener('click', () => this.nextStep());
        }
        
        if (prevBtn) {
            prevBtn.addEventListener('click', () => this.prevStep());
        }
    }
    
    nextStep() {
        // Validate step 1
        if (this.currentStep === 1) {
            if (!this.resumeFile) {
                alert('Please upload your resume first.');
                return;
            }
        }
        
        // Hide current step
        const currentStepEl = document.querySelector(`.form-step[data-step="${this.currentStep}"]`);
        const currentProgress = document.querySelector(`.progress-step[data-step="${this.currentStep}"]`);
        
        if (currentStepEl) currentStepEl.classList.remove('active');
        if (currentProgress) currentProgress.classList.remove('active');
        
        // Show next step
        this.currentStep++;
        const nextStepEl = document.querySelector(`.form-step[data-step="${this.currentStep}"]`);
        const nextProgress = document.querySelector(`.progress-step[data-step="${this.currentStep}"]`);
        
        if (nextStepEl) nextStepEl.classList.add('active');
        if (nextProgress) nextProgress.classList.add('active');
    }
    
    prevStep() {
        // Hide current step
        const currentStepEl = document.querySelector(`.form-step[data-step="${this.currentStep}"]`);
        const currentProgress = document.querySelector(`.progress-step[data-step="${this.currentStep}"]`);
        
        if (currentStepEl) currentStepEl.classList.remove('active');
        if (currentProgress) currentProgress.classList.remove('active');
        
        // Show previous step
        this.currentStep--;
        const prevStepEl = document.querySelector(`.form-step[data-step="${this.currentStep}"]`);
        const prevProgress = document.querySelector(`.progress-step[data-step="${this.currentStep}"]`);
        
        if (prevStepEl) prevStepEl.classList.add('active');
        if (prevProgress) prevProgress.classList.add('active');
    }
    
    setupFormSubmission() {
        const form = document.getElementById('quickApplicationForm');
        if (!form) return;
        
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.submitForm();
        });
    }
    
    submitForm() {
        // Validate step 2
        const fullName = document.getElementById('fullName');
        const email = document.getElementById('email');
        const position = document.getElementById('position');
        
        let isValid = true;
        
        if (!fullName.value.trim()) {
            this.showError(fullName, 'Full name is required');
            isValid = false;
        } else {
            this.clearError(fullName);
        }
        
        if (!email.value.trim()) {
            this.showError(email, 'Email is required');
            isValid = false;
        } else if (!this.isValidEmail(email.value)) {
            this.showError(email, 'Please enter a valid email');
            isValid = false;
        } else {
            this.clearError(email);
        }
        
        if (!position.value) {
            this.showError(position, 'Please select a position');
            isValid = false;
        } else {
            this.clearError(position);
        }
        
        if (!isValid) return;
        
        // Prepare data
        const formData = new FormData();
        formData.append('fullName', fullName.value);
        formData.append('email', email.value);
        formData.append('phone', document.getElementById('phone').value || '');
        formData.append('position', position.value);
        
        if (this.resumeFile) {
            formData.append('resume', this.resumeFile);
        }
        
        // In a real app, you would send this to your backend
        console.log('Application submitted:', {
            name: fullName.value,
            email: email.value,
            position: position.value,
            resume: this.resumeFile ? this.resumeFile.name : 'No file'
        });
        
        // Show success message
        alert('Thank you for your application! We will review it and contact you soon.');
        
        // Reset form
        form.reset();
        this.currentStep = 1;
        this.resumeFile = null;
        
        // Reset UI
        document.querySelectorAll('.form-step').forEach(step => {
            step.classList.remove('active');
        });
        document.querySelector('.form-step[data-step="1"]').classList.add('active');
        
        document.querySelectorAll('.progress-step').forEach(step => {
            step.classList.remove('active');
        });
        document.querySelector('.progress-step[data-step="1"]').classList.add('active');
        
        // Reset file upload area
        const dropArea = document.getElementById('resumeDropArea');
        if (dropArea) {
            dropArea.innerHTML = `
                <input type="file" id="resume" name="resume" accept=".pdf,.doc,.docx" required hidden>
                <i class="fas fa-cloud-upload-alt"></i>
                <p>Drag & drop your resume or <span class="browse-link" id="browseLink">browse</span></p>
                <p class="file-info">Supported: PDF, DOC, DOCX (Max 5MB)</p>
            `;
            this.setupFileUpload();
        }
    }
    
    isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    showError(input, message) {
        this.clearError(input);
        
        const error = document.createElement('div');
        error.className = 'error-message';
        error.textContent = message;
        error.style.color = '#EF4444';
        error.style.fontSize = '0.875rem';
        error.style.marginTop = '0.25rem';
        
        input.parentNode.appendChild(error);
        input.style.borderColor = '#EF4444';
    }
    
    clearError(input) {
        const error = input.parentNode.querySelector('.error-message');
        if (error) {
            error.remove();
        }
        input.style.borderColor = '';
    }
}

// Initialize form handler
document.addEventListener('DOMContentLoaded', () => {
    new FormHandler();
});