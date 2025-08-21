// Advanced Daily Planner JavaScript

class DailyPlanner {
    constructor() {
        this.currentDate = new Date();
        this.dailyPlans = {};
        this.wrapupData = {};
        this.currentEditingId = null;
        this.chart = null;
        
        // Sample data for demonstration
        this.initializeSampleData();
    }

    init() {
        console.log('Initializing Advanced Daily Planner...');
        this.initializeUI();
        this.bindEvents();
        this.updateDisplay();
        this.switchTab('daily-plan');
        console.log('Daily Planner initialized successfully');
    }

    initializeSampleData() {
        const today = this.formatDate(new Date());
        
        // Sample plan data
        this.dailyPlans[today] = {
            date: today,
            daily_plan: [
                {
                    id: '1',
                    task: "Morning Yoga",
                    time_slot: "5:30 AM - 6:30 AM",
                    duration_minutes: 60,
                    domain: "You",
                    priority: "High",
                    status: "completed",
                    notes: "Great start to the day"
                },
                {
                    id: '2',
                    task: "DT: Charitable Trust Lectures",
                    time_slot: "7:00 AM - 8:18 AM",
                    duration_minutes: 78,
                    domain: "Study",
                    priority: "High",
                    status: "completed",
                    notes: "Covered all key concepts"
                },
                {
                    id: '3',
                    task: "Extended Break & Lunch",
                    time_slot: "11:30 AM - 12:30 PM",
                    duration_minutes: 60,
                    domain: "You",
                    priority: "Medium",
                    status: "not_done",
                    notes: "Took shorter break"
                }
            ],
            time_planned_minutes: 198,
            motivational_note: "Ready to crush today's goals!"
        };

        // Sample wrap-up data
        this.wrapupData[today] = {
            date: today,
            studied: ["DT: Charitable Trust concepts", "Session notes completed"],
            time_spent_minutes: 126,
            screen_time_spent_minutes: 30,
            mistakes: ["Skipped breakfast", "Took shorter lunch break"],
            insights: ["Morning study sessions are most productive", "Need better break management"],
            recommendations: ["Maintain consistent meal times", "Use timer for breaks"],
            study_vs_phone_analysis: "Good ratio: 126 min study vs 30 min phone time",
            motivational_note: "Solid progress on DT topics!"
        };
    }

    initializeUI() {
        this.updateCurrentDate();
        this.updateHeaderStats();
        this.updateScheduleTable();
        this.updateAnalysis();
        
        // Initialize export checkboxes
        const exportPlan = document.getElementById('export-plan');
        const exportWrapup = document.getElementById('export-wrapup');
        if (exportPlan && exportWrapup) {
            exportPlan.addEventListener('change', () => this.generateExportData());
            exportWrapup.addEventListener('change', () => this.generateExportData());
        }
    }

    updateCurrentDate() {
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        const dateElement = document.getElementById('current-date');
        if (dateElement) {
            dateElement.textContent = this.currentDate.toLocaleDateString('en-US', options);
        }
    }

    bindEvents() {
        console.log('Binding events...');

        // Tab navigation - Fixed event binding
        document.querySelectorAll('.nav-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const tabId = e.currentTarget.getAttribute('data-tab');
                console.log('Tab clicked:', tabId);
                this.switchTab(tabId);
            });
        });

        // JSON input events
        this.bindJSONInputEvents();
        
        // Schedule table events
        this.bindScheduleEvents();
        
        // Modal events
        this.bindModalEvents();
        
        // Export events
        this.bindExportEvents();

        console.log('All events bound successfully');
    }

    bindJSONInputEvents() {
        // Evening planning JSON
        const parseEveningBtn = document.getElementById('parse-evening-json');
        const validateEveningBtn = document.getElementById('validate-evening-json');
        
        if (parseEveningBtn) {
            parseEveningBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.parseEveningJSON();
            });
        }
        
        if (validateEveningBtn) {
            validateEveningBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.validateEveningJSON();
            });
        }

        // Wrap-up JSON
        const parseWrapupBtn = document.getElementById('parse-wrapup-json');
        const validateWrapupBtn = document.getElementById('validate-wrapup-json');
        
        if (parseWrapupBtn) {
            parseWrapupBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.parseWrapupJSON();
            });
        }
        
        if (validateWrapupBtn) {
            validateWrapupBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.validateWrapupJSON();
            });
        }
    }

    bindScheduleEvents() {
        const addTimeSlotBtn = document.getElementById('add-time-slot');
        if (addTimeSlotBtn) {
            addTimeSlotBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.openTaskModal();
            });
        }
    }

    bindModalEvents() {
        // Task modal
        const taskModal = document.getElementById('task-modal');
        const modalClose = document.getElementById('modal-close');
        const modalCancel = document.getElementById('modal-cancel');
        const modalOverlay = document.getElementById('modal-overlay');
        const taskForm = document.getElementById('task-form');
        const modalSave = document.getElementById('modal-save');

        if (modalClose) {
            modalClose.addEventListener('click', (e) => {
                e.preventDefault();
                this.closeTaskModal();
            });
        }

        if (modalCancel) {
            modalCancel.addEventListener('click', (e) => {
                e.preventDefault();
                this.closeTaskModal();
            });
        }

        if (modalOverlay) {
            modalOverlay.addEventListener('click', (e) => {
                if (e.target === modalOverlay) {
                    this.closeTaskModal();
                }
            });
        }

        if (modalSave) {
            modalSave.addEventListener('click', (e) => {
                e.preventDefault();
                this.saveTimeSlot();
            });
        }

        if (taskForm) {
            taskForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.saveTimeSlot();
            });
        }

        // Export modal
        const exportModalClose = document.getElementById('export-modal-close');
        const exportClose = document.getElementById('export-close');
        const exportCopy = document.getElementById('export-copy');

        if (exportModalClose) {
            exportModalClose.addEventListener('click', (e) => {
                e.preventDefault();
                this.closeExportModal();
            });
        }

        if (exportClose) {
            exportClose.addEventListener('click', (e) => {
                e.preventDefault();
                this.closeExportModal();
            });
        }

        if (exportCopy) {
            exportCopy.addEventListener('click', (e) => {
                e.preventDefault();
                this.copyExportData();
            });
        }
    }

    bindExportEvents() {
        const exportBtn = document.getElementById('export-json-btn');
        if (exportBtn) {
            exportBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.openExportModal();
            });
        }
    }

    switchTab(tabId) {
        console.log(`Switching to tab: ${tabId}`);
        
        // Update tab buttons
        document.querySelectorAll('.nav-tab').forEach(tab => {
            tab.classList.remove('active');
            if (tab.getAttribute('data-tab') === tabId) {
                tab.classList.add('active');
            }
        });

        // Update tab content - Fixed tab switching logic
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
            content.style.display = 'none';
        });
        
        const activeTab = document.getElementById(`${tabId}-tab`);
        if (activeTab) {
            activeTab.classList.add('active');
            activeTab.style.display = 'block';
        }

        // Update content based on active tab
        if (tabId === 'daily-plan') {
            this.updateScheduleTable();
        } else if (tabId === 'analysis') {
            this.updateAnalysis();
        }
        
        console.log(`Successfully switched to tab: ${tabId}`);
    }

    parseEveningJSON() {
        const textarea = document.getElementById('evening-json-input');
        const feedback = document.getElementById('evening-json-feedback');
        
        if (!textarea || !feedback) return;

        try {
            const jsonData = JSON.parse(textarea.value);
            
            // Validate required fields
            if (!jsonData.date || !Array.isArray(jsonData.daily_plan)) {
                throw new Error('Invalid JSON structure. Required fields: date, daily_plan');
            }

            // Process and save the plan
            const processedPlan = this.processPlanData(jsonData);
            this.dailyPlans[processedPlan.date] = processedPlan;
            
            this.showFeedback(feedback, 'success', 'JSON parsed and saved successfully! Switch to Daily Plan tab to view your schedule.');
            this.updateDisplay();
            
        } catch (error) {
            this.showFeedback(feedback, 'error', `JSON parsing error: ${error.message}`);
        }
    }

    validateEveningJSON() {
        const textarea = document.getElementById('evening-json-input');
        const feedback = document.getElementById('evening-json-feedback');
        
        if (!textarea || !feedback) return;

        try {
            const jsonData = JSON.parse(textarea.value);
            this.showFeedback(feedback, 'success', 'JSON is valid! You can now parse and save it.');
        } catch (error) {
            this.showFeedback(feedback, 'error', `JSON validation error: ${error.message}`);
        }
    }

    parseWrapupJSON() {
        const textarea = document.getElementById('wrapup-json-input');
        const feedback = document.getElementById('wrapup-json-feedback');
        
        if (!textarea || !feedback) return;

        try {
            const jsonData = JSON.parse(textarea.value);
            
            // Validate required fields
            if (!jsonData.date) {
                throw new Error('Invalid JSON structure. Required field: date');
            }

            // Save the wrap-up data
            this.wrapupData[jsonData.date] = jsonData;
            
            this.showFeedback(feedback, 'success', 'Wrap-up data parsed and saved! Switch to Analysis tab to see insights.');
            this.updateDisplay();
            
        } catch (error) {
            this.showFeedback(feedback, 'error', `JSON parsing error: ${error.message}`);
        }
    }

    validateWrapupJSON() {
        const textarea = document.getElementById('wrapup-json-input');
        const feedback = document.getElementById('wrapup-json-feedback');
        
        if (!textarea || !feedback) return;

        try {
            const jsonData = JSON.parse(textarea.value);
            this.showFeedback(feedback, 'success', 'JSON is valid! You can now parse and save it.');
        } catch (error) {
            this.showFeedback(feedback, 'error', `JSON validation error: ${error.message}`);
        }
    }

    processPlanData(jsonData) {
        const processed = {
            date: jsonData.date,
            daily_plan: [],
            time_planned_minutes: jsonData.time_planned_minutes || 0,
            motivational_note: jsonData.motivational_note || ""
        };

        jsonData.daily_plan.forEach((task, index) => {
            processed.daily_plan.push({
                id: task.id || (Date.now() + index).toString(),
                task: task.task,
                time_slot: task.time_slot || this.generateTimeSlot(task.duration_minutes),
                duration_minutes: task.duration_minutes || 0,
                domain: task.domain || 'Personal',
                priority: task.priority || 'Medium',
                status: task.status || 'not_done',
                notes: task.notes || ''
            });
        });

        return processed;
    }

    generateTimeSlot(durationMinutes) {
        // Simple time slot generation - can be enhanced
        const startTime = new Date();
        startTime.setHours(9, 0, 0, 0); // Default start at 9 AM
        const endTime = new Date(startTime.getTime() + (durationMinutes * 60000));
        
        return `${this.formatTime(startTime)} - ${this.formatTime(endTime)}`;
    }

    updateScheduleTable() {
        const tbody = document.getElementById('schedule-tbody');
        if (!tbody) return;

        const today = this.formatDate(this.currentDate);
        const todayPlan = this.dailyPlans[today];

        if (!todayPlan || !todayPlan.daily_plan.length) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="8" class="empty-state" style="text-align: center; padding: 40px; color: var(--color-text-secondary);">
                        No schedule for today. Use JSON Input to add your daily plan or click "Add Time Slot" to create manually.
                    </td>
                </tr>
            `;
            return;
        }

        tbody.innerHTML = todayPlan.daily_plan.map(task => `
            <tr data-task-id="${task.id}">
                <td>${this.formatDisplayDate(new Date(todayPlan.date))}</td>
                <td>${task.time_slot}</td>
                <td>${task.duration_minutes}m</td>
                <td><span class="domain-badge domain-${task.domain.toLowerCase()}">${task.domain}</span></td>
                <td>${this.escapeHtml(task.task)}</td>
                <td class="status-cell">
                    <select class="status-select status-${task.status}" data-task-id="${task.id}">
                        <option value="completed" ${task.status === 'completed' ? 'selected' : ''}>✓ Completed</option>
                        <option value="not_done" ${task.status === 'not_done' ? 'selected' : ''}>✗ Not Done</option>
                        <option value="partial" ${task.status === 'partial' ? 'selected' : ''}>? Partial</option>
                    </select>
                </td>
                <td>
                    <textarea class="notes-input" data-task-id="${task.id}" placeholder="Add notes...">${this.escapeHtml(task.notes)}</textarea>
                </td>
                <td>
                    <button class="action-btn edit" data-task-id="${task.id}" title="Edit">✏️</button>
                    <button class="action-btn delete" data-task-id="${task.id}" title="Delete">🗑️</button>
                </td>
            </tr>
        `).join('');

        // Bind table events after updating innerHTML
        setTimeout(() => {
            this.bindTableEvents();
        }, 100);
        
        this.updatePlanSummary();
    }

    bindTableEvents() {
        console.log('Binding table events...');
        
        // Status change events
        document.querySelectorAll('.status-select').forEach(select => {
            select.addEventListener('change', (e) => {
                const taskId = e.target.getAttribute('data-task-id');
                const newStatus = e.target.value;
                console.log('Status changed:', taskId, newStatus);
                this.updateTaskStatus(taskId, newStatus);
            });
        });

        // Notes events
        document.querySelectorAll('.notes-input').forEach(input => {
            input.addEventListener('blur', (e) => {
                const taskId = e.target.getAttribute('data-task-id');
                const notes = e.target.value;
                console.log('Notes updated:', taskId);
                this.updateTaskNotes(taskId, notes);
            });
        });

        // Action button events
        document.querySelectorAll('.action-btn.edit').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const taskId = e.target.getAttribute('data-task-id');
                console.log('Edit clicked:', taskId);
                this.editTimeSlot(taskId);
            });
        });

        document.querySelectorAll('.action-btn.delete').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const taskId = e.target.getAttribute('data-task-id');
                console.log('Delete clicked:', taskId);
                this.deleteTimeSlot(taskId);
            });
        });
        
        console.log('Table events bound successfully');
    }

    updateTaskStatus(taskId, newStatus) {
        const today = this.formatDate(this.currentDate);
        const todayPlan = this.dailyPlans[today];
        
        if (todayPlan) {
            const task = todayPlan.daily_plan.find(t => t.id === taskId);
            if (task) {
                task.status = newStatus;
                
                // Update visual status
                const select = document.querySelector(`select[data-task-id="${taskId}"]`);
                if (select) {
                    select.className = `status-select status-${newStatus}`;
                }
                
                this.updateDisplay();
                console.log(`Task ${taskId} status updated to ${newStatus}`);
            }
        }
    }

    updateTaskNotes(taskId, notes) {
        const today = this.formatDate(this.currentDate);
        const todayPlan = this.dailyPlans[today];
        
        if (todayPlan) {
            const task = todayPlan.daily_plan.find(t => t.id === taskId);
            if (task) {
                task.notes = notes;
                console.log(`Task ${taskId} notes updated`);
            }
        }
    }

    openTaskModal(taskId = null) {
        this.currentEditingId = taskId;
        const modal = document.getElementById('task-modal');
        const title = document.getElementById('modal-title');
        
        if (!modal) return;

        if (taskId) {
            title.textContent = 'Edit Time Slot';
            this.populateTaskForm(taskId);
        } else {
            title.textContent = 'Add Time Slot';
            this.resetTaskForm();
        }
        
        modal.classList.remove('hidden');
    }

    closeTaskModal() {
        const modal = document.getElementById('task-modal');
        if (modal) {
            modal.classList.add('hidden');
        }
        this.currentEditingId = null;
    }

    saveTimeSlot() {
        const taskTitle = document.getElementById('task-title').value.trim();
        const startTime = document.getElementById('start-time').value;
        const endTime = document.getElementById('end-time').value;
        const domain = document.getElementById('task-domain').value;
        const priority = document.getElementById('task-priority').value;
        const notes = document.getElementById('task-notes').value.trim();

        if (!taskTitle || !startTime || !endTime) {
            alert('Please fill in all required fields');
            return;
        }

        const duration = this.calculateDuration(startTime, endTime);
        const timeSlot = `${this.formatTimeString(startTime)} - ${this.formatTimeString(endTime)}`;

        const taskData = {
            id: this.currentEditingId || Date.now().toString(),
            task: taskTitle,
            time_slot: timeSlot,
            duration_minutes: duration,
            domain: domain,
            priority: priority,
            status: 'not_done',
            notes: notes
        };

        const today = this.formatDate(this.currentDate);
        
        if (!this.dailyPlans[today]) {
            this.dailyPlans[today] = {
                date: today,
                daily_plan: [],
                time_planned_minutes: 0,
                motivational_note: ""
            };
        }

        if (this.currentEditingId) {
            // Edit existing task
            const taskIndex = this.dailyPlans[today].daily_plan.findIndex(t => t.id === this.currentEditingId);
            if (taskIndex !== -1) {
                this.dailyPlans[today].daily_plan[taskIndex] = taskData;
            }
        } else {
            // Add new task
            this.dailyPlans[today].daily_plan.push(taskData);
        }

        // Update total planned time
        this.dailyPlans[today].time_planned_minutes = this.dailyPlans[today].daily_plan
            .reduce((total, task) => total + task.duration_minutes, 0);

        this.closeTaskModal();
        this.updateScheduleTable();
        this.updateDisplay();
    }

    editTimeSlot(taskId) {
        this.openTaskModal(taskId);
    }

    deleteTimeSlot(taskId) {
        if (confirm('Are you sure you want to delete this time slot?')) {
            const today = this.formatDate(this.currentDate);
            const todayPlan = this.dailyPlans[today];
            
            if (todayPlan) {
                todayPlan.daily_plan = todayPlan.daily_plan.filter(t => t.id !== taskId);
                todayPlan.time_planned_minutes = todayPlan.daily_plan
                    .reduce((total, task) => total + task.duration_minutes, 0);
                
                this.updateScheduleTable();
                this.updateDisplay();
            }
        }
    }

    populateTaskForm(taskId) {
        const today = this.formatDate(this.currentDate);
        const todayPlan = this.dailyPlans[today];
        
        if (!todayPlan) return;
        
        const task = todayPlan.daily_plan.find(t => t.id === taskId);
        if (!task) return;

        document.getElementById('task-title').value = task.task;
        document.getElementById('task-domain').value = task.domain;
        document.getElementById('task-priority').value = task.priority;
        document.getElementById('task-notes').value = task.notes;

        // Parse time slot
        const [startTimeStr, endTimeStr] = task.time_slot.split(' - ');
        const startTime = this.parseTimeString(startTimeStr);
        const endTime = this.parseTimeString(endTimeStr);
        
        document.getElementById('start-time').value = startTime;
        document.getElementById('end-time').value = endTime;
    }

    resetTaskForm() {
        document.getElementById('task-form').reset();
        
        // Set default times
        const now = new Date();
        const startTime = new Date(now.getTime() + 60000); // 1 minute from now
        const endTime = new Date(startTime.getTime() + 3600000); // 1 hour later
        
        document.getElementById('start-time').value = this.formatTime(startTime, false);
        document.getElementById('end-time').value = this.formatTime(endTime, false);
    }

    updatePlanSummary() {
        const today = this.formatDate(this.currentDate);
        const todayPlan = this.dailyPlans[today];

        let totalTasks = 0;
        let completedTasks = 0;
        let studyTime = 0;

        if (todayPlan && todayPlan.daily_plan) {
            totalTasks = todayPlan.daily_plan.length;
            completedTasks = todayPlan.daily_plan.filter(t => t.status === 'completed').length;
            studyTime = todayPlan.daily_plan
                .filter(t => t.domain === 'Study')
                .reduce((total, task) => total + task.duration_minutes, 0);
        }

        const totalTasksEl = document.getElementById('total-tasks-count');
        const completedTasksEl = document.getElementById('completed-tasks-count');
        const studyTimeEl = document.getElementById('study-time-planned');

        if (totalTasksEl) totalTasksEl.textContent = totalTasks;
        if (completedTasksEl) completedTasksEl.textContent = completedTasks;
        if (studyTimeEl) studyTimeEl.textContent = this.formatDuration(studyTime);
    }

    updateHeaderStats() {
        const today = this.formatDate(this.currentDate);
        const todayPlan = this.dailyPlans[today];
        const todayWrapup = this.wrapupData[today];

        let plannedTime = 0;
        let completionRate = 0;
        let efficiencyScore = 0;

        if (todayPlan) {
            plannedTime = todayPlan.time_planned_minutes;
            if (todayPlan.daily_plan.length > 0) {
                const completed = todayPlan.daily_plan.filter(t => t.status === 'completed').length;
                completionRate = Math.round((completed / todayPlan.daily_plan.length) * 100);
            }
        }

        if (todayWrapup && todayPlan) {
            // Calculate efficiency based on time spent vs planned
            if (plannedTime > 0) {
                efficiencyScore = Math.min(100, Math.round((todayWrapup.time_spent_minutes / plannedTime) * 100));
            }
        }

        const plannedTimeEl = document.getElementById('planned-time');
        const completionRateEl = document.getElementById('completion-rate');
        const efficiencyScoreEl = document.getElementById('efficiency-score');

        if (plannedTimeEl) plannedTimeEl.textContent = this.formatDuration(plannedTime);
        if (completionRateEl) completionRateEl.textContent = completionRate + '%';
        if (efficiencyScoreEl) efficiencyScoreEl.textContent = efficiencyScore + '%';
    }

    updateAnalysis() {
        const today = this.formatDate(this.currentDate);
        const todayPlan = this.dailyPlans[today];
        const todayWrapup = this.wrapupData[today];

        this.updateAnalysisMetrics(todayPlan, todayWrapup);
        this.updateGoalAlignment(todayPlan, todayWrapup);
        this.updateTimeChart(todayPlan, todayWrapup);
        this.updateInsights(todayWrapup);
        this.updateComparison(todayWrapup);
        this.updateMotivation(todayWrapup);
    }

    updateAnalysisMetrics(plan, wrapup) {
        let studyTime = 0;
        let screenTime = 0;
        let ratio = '0:0';
        let completion = 0;

        if (wrapup) {
            studyTime = wrapup.time_spent_minutes || 0;
            screenTime = wrapup.screen_time_spent_minutes || 0;
            if (studyTime > 0 && screenTime > 0) {
                ratio = `${Math.round(studyTime/60)}:${Math.round(screenTime/60)}`;
            }
        }

        if (plan && plan.daily_plan.length > 0) {
            const completed = plan.daily_plan.filter(t => t.status === 'completed').length;
            completion = Math.round((completed / plan.daily_plan.length) * 100);
        }

        const studyTimeEl = document.getElementById('total-study-time');
        const screenTimeEl = document.getElementById('screen-time');
        const ratioEl = document.getElementById('productivity-ratio');
        const completionEl = document.getElementById('task-completion');

        if (studyTimeEl) studyTimeEl.textContent = this.formatDuration(studyTime);
        if (screenTimeEl) screenTimeEl.textContent = this.formatDuration(screenTime);
        if (ratioEl) ratioEl.textContent = ratio;
        if (completionEl) completionEl.textContent = completion + '%';
    }

    updateGoalAlignment(plan, wrapup) {
        let alignment = 'neutral';
        let alignmentText = 'Analyzing your performance...';
        let details = 'Complete your wrap-up to see detailed alignment analysis.';

        if (wrapup && plan) {
            const completion = plan.daily_plan.length > 0 ? 
                (plan.daily_plan.filter(t => t.status === 'completed').length / plan.daily_plan.length) * 100 : 0;
            
            const studyPhoneRatio = wrapup.screen_time_spent_minutes > 0 ? 
                wrapup.time_spent_minutes / wrapup.screen_time_spent_minutes : 10;

            if (completion >= 80 && studyPhoneRatio >= 3) {
                alignment = 'good';
                alignmentText = 'Excellent! You\'re well-aligned with your goals.';
                details = 'High task completion rate and good study-to-screen time ratio. Keep up the excellent work!';
            } else if (completion >= 60 && studyPhoneRatio >= 2) {
                alignment = 'neutral';
                alignmentText = 'Good progress, but room for improvement.';
                details = 'You\'re making progress but could optimize your time management and focus.';
            } else {
                alignment = 'poor';
                alignmentText = 'Needs attention - not aligned with goals.';
                details = 'Low completion rate or poor study-to-screen ratio. Consider reviewing your planning and execution strategies.';
            }
        }

        const indicator = document.getElementById('alignment-indicator');
        const text = document.getElementById('alignment-text');
        const detailsEl = document.getElementById('alignment-details');

        if (indicator) {
            indicator.className = `alignment-indicator ${alignment}`;
        }
        if (text) text.textContent = alignmentText;
        if (detailsEl) detailsEl.innerHTML = `<p>${details}</p>`;
    }

    updateTimeChart(plan, wrapup) {
        const ctx = document.getElementById('time-chart');
        if (!ctx) return;

        // Destroy existing chart
        if (this.chart) {
            this.chart.destroy();
        }

        let data = {
            labels: ['Study', 'Personal', 'Screen Time', 'Other'],
            datasets: [{
                data: [0, 0, 0, 0],
                backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5'],
                borderWidth: 2,
                borderColor: '#ffffff'
            }]
        };

        if (plan && wrapup) {
            const studyTime = wrapup.time_spent_minutes || 0;
            const screenTime = wrapup.screen_time_spent_minutes || 0;
            const personalTime = plan.daily_plan
                .filter(t => t.domain === 'You' && t.status === 'completed')
                .reduce((total, task) => total + task.duration_minutes, 0);
            const otherTime = Math.max(0, (24 * 60) - studyTime - screenTime - personalTime);

            data.datasets[0].data = [studyTime, personalTime, screenTime, otherTime];
        }

        this.chart = new Chart(ctx, {
            type: 'doughnut',
            data: data,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            usePointStyle: true
                        }
                    }
                }
            }
        });
    }

    updateInsights(wrapup) {
        const insightsList = document.getElementById('insights-list');
        const recommendationsList = document.getElementById('recommendations-list');

        if (!wrapup) {
            if (insightsList) {
                insightsList.innerHTML = '<li>Complete your daily wrap-up to see personalized insights</li>';
            }
            if (recommendationsList) {
                recommendationsList.innerHTML = '<li>Start planning your day to get tailored recommendations</li>';
            }
            return;
        }

        if (insightsList && wrapup.insights) {
            insightsList.innerHTML = wrapup.insights.map(insight => 
                `<li>${this.escapeHtml(insight)}</li>`
            ).join('');
        }

        if (recommendationsList && wrapup.recommendations) {
            recommendationsList.innerHTML = wrapup.recommendations.map(rec => 
                `<li>${this.escapeHtml(rec)}</li>`
            ).join('');
        }
    }

    updateComparison(wrapup) {
        const studyBar = document.getElementById('study-bar');
        const phoneBar = document.getElementById('phone-bar');
        const analysisEl = document.getElementById('comparison-analysis');

        if (!wrapup) {
            if (analysisEl) {
                analysisEl.innerHTML = '<p>Add your wrap-up data to see the analysis.</p>';
            }
            return;
        }

        const studyTime = wrapup.time_spent_minutes || 0;
        const phoneTime = wrapup.screen_time_spent_minutes || 0;
        const total = studyTime + phoneTime;

        if (total > 0) {
            const studyPercent = (studyTime / total) * 100;
            const phonePercent = (phoneTime / total) * 100;

            if (studyBar) studyBar.style.width = studyPercent + '%';
            if (phoneBar) phoneBar.style.width = phonePercent + '%';
        }

        if (analysisEl && wrapup.study_vs_phone_analysis) {
            analysisEl.innerHTML = `<p>${this.escapeHtml(wrapup.study_vs_phone_analysis)}</p>`;
        }
    }

    updateMotivation(wrapup) {
        const quoteEl = document.getElementById('motivational-quote');
        const noteEl = document.getElementById('motivation-note');

        const defaultQuote = "The best time to plant a tree was 20 years ago. The second best time is now.";
        const defaultNote = "Start your planning journey today!";

        if (quoteEl) {
            quoteEl.textContent = defaultQuote;
        }

        if (noteEl) {
            noteEl.textContent = wrapup && wrapup.motivational_note ? 
                wrapup.motivational_note : defaultNote;
        }
    }

    openExportModal() {
        const modal = document.getElementById('export-modal');
        if (modal) {
            this.generateExportData();
            modal.classList.remove('hidden');
        }
    }

    closeExportModal() {
        const modal = document.getElementById('export-modal');
        if (modal) {
            modal.classList.add('hidden');
        }
    }

    generateExportData() {
        const today = this.formatDate(this.currentDate);
        const exportPlan = document.getElementById('export-plan');
        const exportWrapup = document.getElementById('export-wrapup');
        const textarea = document.getElementById('export-textarea');

        let exportData = {};

        if (exportPlan && exportPlan.checked && this.dailyPlans[today]) {
            exportData.daily_plan = this.dailyPlans[today];
        }

        if (exportWrapup && exportWrapup.checked && this.wrapupData[today]) {
            exportData.wrapup_data = this.wrapupData[today];
        }

        if (textarea) {
            textarea.value = JSON.stringify(exportData, null, 2);
        }
    }

    copyExportData() {
        const textarea = document.getElementById('export-textarea');
        if (textarea) {
            textarea.select();
            navigator.clipboard.writeText(textarea.value).then(() => {
                // Show feedback
                const copyBtn = document.getElementById('export-copy');
                if (copyBtn) {
                    const originalText = copyBtn.textContent;
                    copyBtn.textContent = '✅ Copied!';
                    setTimeout(() => {
                        copyBtn.textContent = originalText;
                    }, 2000);
                }
            }).catch(() => {
                // Fallback for older browsers
                document.execCommand('copy');
            });
        }
    }

    updateDisplay() {
        this.updateHeaderStats();
        this.updatePlanSummary();
    }

    showFeedback(element, type, message) {
        element.className = `json-feedback ${type}`;
        element.textContent = message;
        element.style.display = 'block';
        
        setTimeout(() => {
            element.style.display = 'none';
        }, 5000);
    }

    // Utility methods
    formatDate(date) {
        return date.toISOString().split('T')[0];
    }

    formatDisplayDate(date) {
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);

        const dateStr = this.formatDate(date);
        const todayStr = this.formatDate(today);
        const tomorrowStr = this.formatDate(tomorrow);
        const yesterdayStr = this.formatDate(yesterday);

        if (dateStr === todayStr) return 'Today';
        if (dateStr === tomorrowStr) return 'Tomorrow';
        if (dateStr === yesterdayStr) return 'Yesterday';
        
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }

    formatTime(date, includeAmPm = true) {
        if (includeAmPm) {
            return date.toLocaleTimeString('en-US', { 
                hour: 'numeric', 
                minute: '2-digit',
                hour12: true 
            });
        } else {
            return date.toTimeString().slice(0, 5);
        }
    }

    formatTimeString(timeStr) {
        const [hours, minutes] = timeStr.split(':');
        const date = new Date();
        date.setHours(parseInt(hours), parseInt(minutes));
        return this.formatTime(date);
    }

    parseTimeString(timeStr) {
        const match = timeStr.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
        if (match) {
            let hours = parseInt(match[1]);
            const minutes = parseInt(match[2]);
            const ampm = match[3].toUpperCase();
            
            if (ampm === 'PM' && hours !== 12) hours += 12;
            if (ampm === 'AM' && hours === 12) hours = 0;
            
            return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
        }
        return '09:00';
    }

    calculateDuration(startTime, endTime) {
        const [startHours, startMinutes] = startTime.split(':').map(Number);
        const [endHours, endMinutes] = endTime.split(':').map(Number);
        
        const startTotalMinutes = startHours * 60 + startMinutes;
        const endTotalMinutes = endHours * 60 + endMinutes;
        
        return Math.max(0, endTotalMinutes - startTotalMinutes);
    }

    formatDuration(minutes) {
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;
        
        if (hours === 0) return `${mins}m`;
        if (mins === 0) return `${hours}h`;
        return `${hours}h ${mins}m`;
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing Advanced Daily Planner...');
    window.dailyPlanner = new DailyPlanner();
    window.dailyPlanner.init();
});