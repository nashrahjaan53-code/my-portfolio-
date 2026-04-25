// js/calendar.js
document.addEventListener('DOMContentLoaded', function() {
    // Calendar functionality
    const calendarDays = document.getElementById('calendar-days');
    const currentMonthElement = document.getElementById('current-month');
    const prevMonthButton = document.getElementById('prev-month');
    const nextMonthButton = document.getElementById('next-month');
    const timeSlotsElement = document.getElementById('time-slots');
    const bookingDateInput = document.getElementById('booking-date');
    const bookingTimeInput = document.getElementById('booking-time');
    const bookingForm = document.getElementById('booking-form');
    
    let currentDate = new Date();
    let selectedDate = null;
    let selectedTime = null;
    
    // Available time slots
    const availableTimeSlots = [
        '09:00 AM', '10:00 AM', '11:00 AM', 
        '12:00 PM', '01:00 PM', '02:00 PM', 
        '03:00 PM', '04:00 PM', '05:00 PM'
    ];
    
    // Mock booked slots (in a real app, this would come from a server)
    const bookedSlots = {
        '2026-02-10': ['10:00 AM', '02:00 PM'],
        '2026-02-15': ['09:00 AM', '01:00 PM', '04:00 PM'],
        '2026-02-20': ['11:00 AM', '03:00 PM']
    };
    
    // Render calendar
    function renderCalendar() {
        // Clear previous calendar days
        calendarDays.innerHTML = '';
        
        // Set current month display
        const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                           'July', 'August', 'September', 'October', 'November', 'December'];
        currentMonthElement.textContent = `${monthNames[currentDate.getMonth()]} ${currentDate.getFullYear()}`;
        
        // Get first day of month and total days
        const firstDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
        const lastDay = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
        const totalDays = lastDay.getDate();
        const firstDayIndex = firstDay.getDay(); // 0 = Sunday, 1 = Monday, etc.
        
        // Get today's date for comparison
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        // Add empty cells for days before the first day of the month
        for (let i = 0; i < firstDayIndex; i++) {
            const emptyDay = document.createElement('div');
            emptyDay.classList.add('calendar-day', 'empty');
            calendarDays.appendChild(emptyDay);
        }
        
        // Add days of the month
        for (let day = 1; day <= totalDays; day++) {
            const dayElement = document.createElement('div');
            dayElement.classList.add('calendar-day');
            dayElement.textContent = day;
            
            // Create date object for this day
            const dayDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
            dayDate.setHours(0, 0, 0, 0);
            
            // Check if it's today
            if (dayDate.getTime() === today.getTime()) {
                dayElement.classList.add('today');
            }
            
            // Check if it's in the past
            if (dayDate < today) {
                dayElement.classList.add('past');
            } else {
                // Add click event for future dates
                dayElement.addEventListener('click', function() {
                    selectDate(dayDate, day);
                });
                
                // Check if this date is selected
                if (selectedDate && selectedDate.getTime() === dayDate.getTime()) {
                    dayElement.classList.add('selected');
                }
            }
            
            calendarDays.appendChild(dayElement);
        }
    }
    
    // Select a date
    function selectDate(date, day) {
        selectedDate = date;
        selectedTime = null;
        
        // Update selected date display
        const dateString = date.toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });
        bookingDateInput.value = dateString;
        bookingTimeInput.value = '';
        
        // Update calendar display
        const allDays = document.querySelectorAll('.calendar-day:not(.empty):not(.past)');
        allDays.forEach(dayEl => {
            dayEl.classList.remove('selected');
        });
        
        // Find and select the clicked day
        const dayElements = document.querySelectorAll('.calendar-day');
        dayElements.forEach(dayEl => {
            if (parseInt(dayEl.textContent) === day && !dayEl.classList.contains('empty') && !dayEl.classList.contains('past')) {
                dayEl.classList.add('selected');
            }
        });
        
        // Render time slots for selected date
        renderTimeSlots(date);
    }
    
    // Render time slots for selected date
    function renderTimeSlots(date) {
        // Clear previous time slots
        timeSlotsElement.innerHTML = '';
        
        // Format date for comparison
        const dateString = date.toISOString().split('T')[0];
        
        // Get booked slots for this date
        const dateBookedSlots = bookedSlots[dateString] || [];
        
        // Create time slot elements
        availableTimeSlots.forEach(time => {
            const timeSlot = document.createElement('div');
            timeSlot.classList.add('time-slot');
            timeSlot.textContent = time;
            
            // Check if this slot is booked
            if (dateBookedSlots.includes(time)) {
                timeSlot.classList.add('booked');
            } else {
                // Add click event for available slots
                timeSlot.addEventListener('click', function() {
                    selectTime(time);
                });
                
                // Check if this time is selected
                if (selectedTime === time) {
                    timeSlot.classList.add('selected');
                }
            }
            
            timeSlotsElement.appendChild(timeSlot);
        });
    }
    
    // Select a time slot
    function selectTime(time) {
        selectedTime = time;
        bookingTimeInput.value = time;
        
        // Update time slots display
        const allTimeSlots = document.querySelectorAll('.time-slot:not(.booked)');
        allTimeSlots.forEach(slot => {
            slot.classList.remove('selected');
        });
        
        // Find and select the clicked time slot
        const timeSlots = document.querySelectorAll('.time-slot');
        timeSlots.forEach(slot => {
            if (slot.textContent === time && !slot.classList.contains('booked')) {
                slot.classList.add('selected');
            }
        });
    }
    
    // Previous month button
    prevMonthButton.addEventListener('click', function() {
        currentDate.setMonth(currentDate.getMonth() - 1);
        renderCalendar();
    });
    
    // Next month button
    nextMonthButton.addEventListener('click', function() {
        currentDate.setMonth(currentDate.getMonth() + 1);
        renderCalendar();
    });
    
    // Form submission
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (!selectedDate) {
            showNotification('Please select a date for your consultation.', 'error');
            return;
        }
        
        if (!selectedTime) {
            showNotification('Please select a time slot for your consultation.', 'error');
            return;
        }
        
        // Get form data
        const formData = {
            name: document.getElementById('booking-name').value,
            email: document.getElementById('booking-email').value,
            phone: document.getElementById('booking-phone').value,
            company: document.getElementById('booking-company').value,
            project: document.getElementById('booking-project').value,
            date: selectedDate.toISOString().split('T')[0],
            time: selectedTime,
            message: document.getElementById('booking-message').value,
            bookedAt: new Date().toISOString()
        };
        
        // Show success message
        showNotification(`Consultation booked for ${bookingDateInput.value} at ${selectedTime}! We'll send a confirmation email shortly.`, 'success');
        
        // Reset form
        bookingForm.reset();
        selectedDate = null;
        selectedTime = null;
        bookingDateInput.value = '';
        bookingTimeInput.value = '';
        
        // Update calendar
        const allDays = document.querySelectorAll('.calendar-day');
        allDays.forEach(dayEl => {
            dayEl.classList.remove('selected');
        });
        
        // Update time slots
        const allTimeSlots = document.querySelectorAll('.time-slot');
        allTimeSlots.forEach(slot => {
            slot.classList.remove('selected');
        });
        
        // In a real app, you would send this data to a server
        console.log('Booking data:', formData);
    });
    
    // Initialize calendar
    renderCalendar();
    renderTimeSlots(new Date());
    
    // Set today as default selected date
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    selectDate(today, today.getDate());
    
    // Notification function
    function showNotification(message, type) {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        // Style the notification
        notification.style.position = 'fixed';
        notification.style.bottom = '30px';
        notification.style.right = '30px';
        notification.style.padding = '20px 30px';
        notification.style.borderRadius = '12px';
        notification.style.color = 'white';
        notification.style.fontWeight = '600';
        notification.style.fontSize = '1.1rem';
        notification.style.zIndex = '10000';
        notification.style.boxShadow = '0 10px 25px rgba(0,0,0,0.3)';
        notification.style.transform = 'translateY(100px)';
        notification.style.opacity = '0';
        notification.style.transition = 'all 0.4s ease';
        notification.style.maxWidth = '400px';
        
        if (type === 'success') {
            notification.style.background = 'linear-gradient(45deg, #8a2be2, #4b0082)';
            notification.style.borderLeft = '5px solid #00ff88';
        } else if (type === 'error') {
            notification.style.background = 'linear-gradient(45deg, #ff416c, #ff4b2b)';
            notification.style.borderLeft = '5px solid #ffcc00';
        } else {
            notification.style.background = 'linear-gradient(45deg, #2193b0, #6dd5ed)';
            notification.style.borderLeft = '5px solid #00ffff';
        }
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateY(0)';
            notification.style.opacity = '1';
        }, 10);
        
        // Remove after 5 seconds
        setTimeout(() => {
            notification.style.transform = 'translateY(100px)';
            notification.style.opacity = '0';
            
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 400);
        }, 5000);
    }
});