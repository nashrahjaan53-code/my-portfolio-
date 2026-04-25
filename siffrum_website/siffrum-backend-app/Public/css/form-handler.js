// Form Handler for Application and Contact Forms
class FormHandler {
    constructor() {
        this.currentStep = 1;
        this.formData = {};
        this.init();
    }
    
    init() {
        this.setupFileUpload();
        this.setupFormNavigation();
        this.setupFormSubmission();
    }
    
    setupFileUpload() {
        const resumeInput = document.getElementById('resume');
        const dropArea = document.getElementById('resumeDropArea');
        
        if (resumeInput && dropArea) {
            // Click event
            dropArea.addEventListener('click', () => resumeInput.click());
            
            // Drag and drop events
            ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
                dropArea.addEventListener(eventName, this.preventDefaults);
            });
            
            // Highlight drop area
            ['dragenter', 'dragover'].forEach(eventName => {
                dropArea.addEventListener(eventName, () => {
                    dropArea.classList.add('highlight');
                });
            });
            
            ['dragleave', 'drop'].forEach(eventName => {
                dropArea.addEventListener(eventName, () => {
                    dropArea.classList.remove('highlight');
                });
            });
            
            // Handle drop
            dropArea.addEventListener('drop', (e) => {
                const files = e.dataTransfer.files;
                if (files.length > 0) {
                    resumeInput.files = files;
                    this.handleFileSelect(files[0]);
                }
            });
            
            // Handle file select
            resumeInput.addEventListener('change', (e) => {
                if (e.target.files.length > 0) {
                    this.handleFileSelect(e.target.files[0]);
                }
            });
        }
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
                <i class="fas fa-check-circle" style="color: var(--success-color);"></i>
                <p>${file.name}</p>
                <p class="file-info">${(file.size / 1024 / 1024).toFixed(2)} MB</p>
                <button class="btn-change">Change File</button>
            `;
            
            // Add change file button event
            const changeBtn = dropArea.querySelector('.btn-change');
            if (changeBtn) {
                changeBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    document.getElementById('resume').click();
                });
            }
        }
        
        // Store file
        this.formData.resume = file;
    }
    
    setupFormNavigation() {
        // Next button for application form
        const nextButtons = document.querySelectorAll('.btn-next');
        nextButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                this.nextStep();
            });
        });
        
        // Previous buttons
        const prevButtons = document.querySelectorAll('.btn-prev');
        prevButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                this.prevStep();
            });
        });
    }
    
    nextStep() {
        const currentStepElement = document.querySelector(`.form-step[data-step="${this.currentStep}"]`);
        if (!currentStepElement) return;
        
        // Validate current step
        if (!this.validateStep(this.currentStep)) {
            return;
        }
        
        // Hide current step
        currentStepElement.classList.remove('active');
        
        // Update progress
        const currentProgress = document.querySelector(`.progress-step[data-step="${this.currentStep}"]`);
        if (currentProgress) {
            currentProgress.classList.remove('active');
        }
        
        // Show next step
        this.currentStep++;
        const nextStepElement = document.querySelector(`.form-step[data-step="${this.currentStep}"]`);
        if (nextStepElement) {
            nextStepElement.classList.add('active');
            
            // Update progress
            const nextProgress = document.querySelector(`.progress-step[data-step="${this.currentStep}"]`);
            if (nextProgress) {
                nextProgress.classList.add('active');
            }
        }
    }
    
    prevStep() {
        const currentStepElement = document.querySelector(`.form-step[data-step="${this.currentStep}"]`);
        if (!currentStepElement) return;
        
        // Hide current step
        currentStepElement.classList.remove('active');
        
        // Update progress
        const currentProgress = document.querySelector(`.progress-step[data-step="${this.currentStep}"]`);
        if (currentProgress) {
            currentProgress.classList.remove('active');
        }
        
        // Show previous step
        this.currentStep--;
        const prevStepElement = document.querySelector(`.form-step[data-step="${this.currentStep}"]`);
        if (prevStepElement) {
            prevStepElement.classList.add('active');
            
            // Update progress
            const prevProgress = document.querySelector(`.progress-step[data-step="${this.currentStep}"]`);
            if (prevProgress) {
                prevProgress.classList.add('active');
            }
        }
    }
    
    validateStep(step) {
        const stepElement = document.querySelector(`.form-step[data-step="${step}"]`);
        if (!stepElement) return true;
        
        let isValid = true;
        const requiredFields = stepElement.querySelectorAll('[required]');
        
        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                isValid = false;
                this.showError(field, 'This field is required');
            } else {
                this.clearError(field);
                
                // Additional validation for email
                if (field.type === 'email') {
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(field.value)) {
                        isValid = false;
                        this.showError(field, 'Please enter a valid email address');
                    }
                }
            }
        });
        
        return isValid;
    }
    
    showError(field, message) {
        this.clearError(field);
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        errorDiv.style.color = 'var(--error-color)';
        errorDiv.style.fontSize = '0.8rem';
        errorDiv.style.marginTop = '0.25rem';
        
        field.parentNode.appendChild(errorDiv);
        field.style.borderColor = 'var(--error-color)';
    }
    
    clearError(field) {
        const errorDiv = field.parentNode.querySelector('.error-message');
        if (errorDiv) {
            errorDiv.remove();
        }
        field.style.borderColor = '';
    }
    
    setupFormSubmission() {
        // Application form
        const applicationForm = document.getElementById('quickApplicationForm');
        if (applicationForm) {
            applicationForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.submitApplicationForm();
            });
        }
        
        // Contact form
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.submitContactForm();
            });
        }
    }
    
    submitApplicationForm() {
        if (!this.validateStep(this.currentStep)) {
            return;
        }
        
        // Collect all form data
        const form = document.getElementById('quickApplicationForm');
        const formData = new FormData(form);
        
        // Add the resume file if it was uploaded
        if (this.formData.resume) {
            formData.append('resumeFile', this.formData.resume);
        }
        
        // Convert to object for display
        const data = {};
        formData.forEach((value, key) => {
            data[key] = value;
        });
        
        console.log('Application submitted:', data);
        
        // Show success message
        alert('Thank you for your application! We will review it and get back to you soon.');
        
        // Reset form
        form.reset();
        this.currentStep = 1;
        
        // Reset steps
        document.querySelectorAll('.form-step').forEach(step => {
            step.classList.remove('active');
        });
        document.querySelector('.form-step[data-step="1"]').classList.add('active');
        
        // Reset progress
        document.querySelectorAll('.progress-step').forEach(step => {
            step.classList.remove('active');
        });
        document.querySelector('.progress-step[data-step="1"]').classList.add('active');
        
        // Reset file upload area
        const dropArea = document.getElementById('resumeDropArea');
        if (dropArea) {
            dropArea.innerHTML = `
                <input type="file" id="resume" name="resume" accept=".pdf,.doc,.docx" required>
                <i class="fas fa-cloud-upload-alt"></i>
                <p>Drag & drop your resume or <span class="browse-link">browse</span></p>
                <p class="file-info">Supported: PDF, DOC, DOCX (Max 5MB)</p>
            `;
            this.setupFileUpload();
        }
        
        // Reset form data
        this.formData = {};
    }
    
    submitContactForm() {
        const form = document.getElementById('contactForm');
        const formData = new FormData(form);
        
        // Validate
        let isValid = true;
        const requiredFields = form.querySelectorAll('[required]');
        
        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                isValid = false;
                this.showError(field, 'This field is required');
            } else {
                this.clearError(field);
            }
        });
        
        if (!isValid) {
            return;
        }
        
        // Convert to object
        const data = {};
        formData.forEach((value, key) => {
            data[key] = value;
        });
        
        console.log('Contact form submitted:', data);
        
        // Show success message
        alert('Thank you for your message! We will get back to you within 24 hours.');
        
        // Reset form
        form.reset();
    }
}

// Initialize form handler when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new FormHandler();
    
    // Form step functions (for inline onclick attributes)
    window.nextFormStep = function(step) {
        const formHandler = new FormHandler();
        formHandler.currentStep = step - 1;
        formHandler.nextStep();
    };
    
    window.prevFormStep = function(step) {
        const formHandler = new FormHandler();
        formHandler.currentStep = step + 1;
        formHandler.prevStep();
    };
});