// Calendar Component for Schedule a Call
class Calendar {
    constructor() {
        this.currentDate = new Date();
        this.selectedDate = null;
        this.selectedTime = null;
        this.availableTimeSlots = [];
        this.init();
    }
    
    init() {
        this.generateTimeSlots();
        this.createCalendar();
        this.addEventListeners();
        this.updateFooterYear();
    }
    
    createCalendar() {
        const calendarContainer = document.querySelector('.calendar-container');
        if (!calendarContainer) return;
        
        calendarContainer.innerHTML = `
            <div class="calendar-header">
                <button class="calendar-nav prev-month"><i class="fas fa-chevron-left"></i></button>
                <h3 class="current-month-year">${this.getMonthYearString()}</h3>
                <button class="calendar-nav next-month"><i class="fas fa-chevron-right"></i></button>
            </div>
            <div class="calendar-grid">
                <div class="weekdays">
                    ${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
                        .map(day => `<div class="weekday">${day}</div>`).join('')}
                </div>
                <div class="calendar-days"></div>
            </div>
            <div class="time-slots-container">
                <h4>Select Time</h4>
                <div class="time-slots"></div>
            </div>
            <div class="calendar-actions">
                <button class="btn-schedule">Schedule Call</button>
            </div>
        `;
        
        this.renderCalendar();
    }
    
    getMonthYearString() {
        return this.currentDate.toLocaleDateString('en-US', { 
            month: 'long', 
            year: 'numeric' 
        });
    }
    
    renderCalendar() {
        const calendarDays = document.querySelector('.calendar-days');
        if (!calendarDays) return;
        
        calendarDays.innerHTML = '';
        
        const year = this.currentDate.getFullYear();
        const month = this.currentDate.getMonth();
        
        // Get first day of month
        const firstDay = new Date(year, month, 1);
        // Get last day of month
        const lastDay = new Date(year, month + 1, 0);
        // Get number of days in month
        const daysInMonth = lastDay.getDate();
        // Get starting day (0 = Sunday, 1 = Monday, etc.)
        const startDay = firstDay.getDay();
        
        // Add empty cells for days before the first day
        for (let i = 0; i < startDay; i++) {
            const emptyCell = document.createElement('div');
            emptyCell.className = 'calendar-day empty';
            calendarDays.appendChild(emptyCell);
        }
        
        // Add days of the month
        for (let day = 1; day <= daysInMonth; day++) {
            const dayCell = document.createElement('div');
            dayCell.className = 'calendar-day';
            dayCell.textContent = day;
            dayCell.dataset.date = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            
            // Check if day is today
            const today = new Date();
            if (year === today.getFullYear() && 
                month === today.getMonth() && 
                day === today.getDate()) {
                dayCell.classList.add('today');
            }
            
            // Check if day is in the past
            const cellDate = new Date(year, month, day);
            if (cellDate < new Date().setHours(0, 0, 0, 0)) {
                dayCell.classList.add('past-day');
            } else {
                // Add click event for future days
                dayCell.addEventListener('click', () => this.selectDate(cellDate));
            }
            
            calendarDays.appendChild(dayCell);
        }
        
        // Update month-year display
        const monthYearElement = document.querySelector('.current-month-year');
        if (monthYearElement) {
            monthYearElement.textContent = this.getMonthYearString();
        }
    }
    
    generateTimeSlots() {
        // Generate available time slots (9 AM to 5 PM, every 30 minutes)
        this.availableTimeSlots = [];
        for (let hour = 9; hour <= 17; hour++) {
            for (let minute = 0; minute < 60; minute += 30) {
                const timeString = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
                this.availableTimeSlots.push({
                    time: timeString,
                    available: Math.random() > 0.3 // 70% chance of being available
                });
            }
        }
    }
    
    selectDate(date) {
        this.selectedDate = date;
        
        // Remove previous selection
        document.querySelectorAll('.calendar-day.selected').forEach(el => {
            el.classList.remove('selected');
        });
        
        // Add selection to clicked date
        const dateString = date.toISOString().split('T')[0];
        const selectedElement = document.querySelector(`[data-date="${dateString}"]`);
        if (selectedElement) {
            selectedElement.classList.add('selected');
        }
        
        // Render time slots for selected date
        this.renderTimeSlots();
    }
    
    renderTimeSlots() {
        const timeSlotsContainer = document.querySelector('.time-slots');
        if (!timeSlotsContainer) return;
        
        timeSlotsContainer.innerHTML = '';
        
        this.availableTimeSlots.forEach(slot => {
            const timeButton = document.createElement('button');
            timeButton.className = 'time-slot';
            timeButton.textContent = slot.time;
            
            if (!slot.available) {
                timeButton.disabled = true;
                timeButton.classList.add('unavailable');
            }
            
            timeButton.addEventListener('click', () => {
                // Remove previous selection
                document.querySelectorAll('.time-slot.selected').forEach(el => {
                    el.classList.remove('selected');
                });
                
                // Add selection
                timeButton.classList.add('selected');
                this.selectedTime = slot.time;
            });
            
            timeSlotsContainer.appendChild(timeButton);
        });
    }
    
    addEventListeners() {
        // Previous month
        const prevMonthBtn = document.querySelector('.prev-month');
        if (prevMonthBtn) {
            prevMonthBtn.addEventListener('click', () => {
                this.currentDate.setMonth(this.currentDate.getMonth() - 1);
                this.renderCalendar();
            });
        }
        
        // Next month
        const nextMonthBtn = document.querySelector('.next-month');
        if (nextMonthBtn) {
            nextMonthBtn.addEventListener('click', () => {
                this.currentDate.setMonth(this.currentDate.getMonth() + 1);
                this.renderCalendar();
            });
        }
        
        // Schedule button
        const scheduleBtn = document.querySelector('.btn-schedule');
        if (scheduleBtn) {
            scheduleBtn.addEventListener('click', () => this.scheduleCall());
        }
    }
    
    scheduleCall() {
        if (!this.selectedDate || !this.selectedTime) {
            alert('Please select a date and time for your call.');
            return;
        }
        
        const formattedDate = this.selectedDate.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        
        // In a real application, you would send this data to a backend
        console.log('Scheduling call for:', {
            date: formattedDate,
            time: this.selectedTime
        });
        
        alert(`Call scheduled for ${formattedDate} at ${this.selectedTime}`);
        
        // Reset selection
        this.selectedDate = null;
        this.selectedTime = null;
        document.querySelectorAll('.selected').forEach(el => {
            el.classList.remove('selected');
        });
    }
    
    updateFooterYear() {
        const yearElements = document.querySelectorAll('.current-year');
        const currentYear = new Date().getFullYear();
        yearElements.forEach(el => {
            el.textContent = currentYear;
        });
    }
}

// Initialize calendar when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Update footer year automatically
    const footerYear = document.querySelector('.footer-bottom p');
    if (footerYear) {
        const currentYear = new Date().getFullYear();
        footerYear.innerHTML = `&copy; ${currentYear} Siffrum. All rights reserved.`;
    }
    
    // Initialize calendar on schedule page
    if (window.location.hash === '#schedule-call' || 
        document.querySelector('.calendar-container')) {
        new Calendar();
    }
});