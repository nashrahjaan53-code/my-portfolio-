// Calendar for Scheduling Calls
class CalendarScheduler {
    constructor() {
        this.currentDate = new Date();
        this.selectedDate = null;
        this.selectedTime = null;
        this.container = document.getElementById('calendarContainer');
        
        if (this.container) {
            this.init();
        }
    }
    
    init() {
        this.renderCalendar();
        this.setupEventListeners();
    }
    
    renderCalendar() {
        const year = this.currentDate.getFullYear();
        const month = this.currentDate.getMonth();
        const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                           'July', 'August', 'September', 'October', 'November', 'December'];
        
        // Get first and last day of month
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const daysInMonth = lastDay.getDate();
        const startingDay = firstDay.getDay();
        
        // Generate calendar HTML
        let calendarHTML = `
            <div class="calendar-header">
                <button class="calendar-nav prev-month">
                    <i class="fas fa-chevron-left"></i>
                </button>
                <div class="current-month">${monthNames[month]} ${year}</div>
                <button class="calendar-nav next-month">
                    <i class="fas fa-chevron-right"></i>
                </button>
            </div>
            
            <div class="calendar-weekdays">
                <div>Sun</div>
                <div>Mon</div>
                <div>Tue</div>
                <div>Wed</div>
                <div>Thu</div>
                <div>Fri</div>
                <div>Sat</div>
            </div>
            
            <div class="calendar-days">
        `;
        
        // Add empty cells for days before the first
        for (let i = 0; i < startingDay; i++) {
            calendarHTML += '<div class="calendar-day disabled"></div>';
        }
        
        // Add days of the month
        const today = new Date();
        for (let day = 1; day <= daysInMonth; day++) {
            const date = new Date(year, month, day);
            const isToday = date.toDateString() === today.toDateString();
            const isPast = date < today && !isToday;
            const isSelected = this.selectedDate && 
                date.toDateString() === this.selectedDate.toDateString();
            
            let dayClass = 'calendar-day';
            if (isToday) dayClass += ' today';
            if (isPast) dayClass += ' disabled';
            if (isSelected) dayClass += ' selected';
            
            calendarHTML += `
                <div class="${dayClass}" data-date="${date.toISOString().split('T')[0]}"
                     ${!isPast ? 'onclick="calendar.selectDate(this)"' : ''}>
                    ${day}
                </div>
            `;
        }
        
        calendarHTML += `
            </div>
            
            <div class="time-slots" id="timeSlots" style="display: none;">
                <h4>Select Time</h4>
                <div class="time-slot-grid" id="timeSlotGrid"></div>
            </div>
            
            <div class="schedule-btn-container">
                <button class="btn-schedule-call" id="scheduleBtn" style="display: none;">
                    Schedule Call
                </button>
            </div>
        `;
        
        this.container.innerHTML = calendarHTML;
        this.setupEventListeners();
    }
    
    selectDate(element) {
        // Remove previous selection
        document.querySelectorAll('.calendar-day.selected').forEach(day => {
            day.classList.remove('selected');
        });
        
        // Add selection
        element.classList.add('selected');
        
        // Set selected date
        const dateStr = element.getAttribute('data-date');
        this.selectedDate = new Date(dateStr);
        
        // Show time slots
        this.showTimeSlots();
    }
    
    showTimeSlots() {
        const timeSlots = document.getElementById('timeSlots');
        const timeSlotGrid = document.getElementById('timeSlotGrid');
        const scheduleBtn = document.getElementById('scheduleBtn');
        
        if (!timeSlots || !timeSlotGrid) return;
        
        // Generate time slots (9 AM to 5 PM, every 30 minutes)
        let timeSlotsHTML = '';
        const timeSlotsData = [];
        
        for (let hour = 9; hour <= 17; hour++) {
            for (let minute = 0; minute < 60; minute += 30) {
                const timeString = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
                const isAvailable = Math.random() > 0.3; // 70% chance of availability
                
                timeSlotsData.push({ time: timeString, available: isAvailable });
                
                timeSlotsHTML += `
                    <div class="time-slot ${isAvailable ? '' : 'booked'}" 
                         data-time="${timeString}"
                         ${isAvailable ? 'onclick="calendar.selectTime(this)"' : ''}>
                        ${timeString}
                    </div>
                `;
            }
        }
        
        timeSlotGrid.innerHTML = timeSlotsHTML;
        timeSlots.style.display = 'block';
        scheduleBtn.style.display = 'block';
        
        this.selectedTime = null;
    }
    
    selectTime(element) {
        // Remove previous selection
        document.querySelectorAll('.time-slot.selected').forEach(slot => {
            slot.classList.remove('selected');
        });
        
        // Add selection
        element.classList.add('selected');
        
        // Set selected time
        this.selectedTime = element.getAttribute('data-time');
    }
    
    setupEventListeners() {
        // Previous month
        const prevBtn = this.container.querySelector('.prev-month');
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                this.currentDate.setMonth(this.currentDate.getMonth() - 1);
                this.renderCalendar();
            });
        }
        
        // Next month
        const nextBtn = this.container.querySelector('.next-month');
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                this.currentDate.setMonth(this.currentDate.getMonth() + 1);
                this.renderCalendar();
            });
        }
        
        // Schedule button
        const scheduleBtn = document.getElementById('scheduleBtn');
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
        
        // Show confirmation
        const confirmBooking = confirm(
            `Confirm booking:\n\nDate: ${formattedDate}\nTime: ${this.selectedTime}\n\nClick OK to confirm.`
        );
        
        if (confirmBooking) {
            // In real app, send this to backend
            console.log('Call scheduled:', {
                date: this.selectedDate,
                time: this.selectedTime
            });
            
            alert(`✅ Call scheduled for ${formattedDate} at ${this.selectedTime}\n\nWe will send a confirmation email with meeting details.`);
            
            // Reset
            this.selectedDate = null;
            this.selectedTime = null;
            this.renderCalendar();
        }
    }
}

// Initialize calendar
let calendar;
document.addEventListener('DOMContentLoaded', () => {
    calendar = new CalendarScheduler();
});