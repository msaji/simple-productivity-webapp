document.addEventListener('DOMContentLoaded', () => {
    const timerInput = document.getElementById('timer-input');
    const startTimersBtn = document.getElementById('start-timers');
    const timersList = document.getElementById('timers-list');

    let timers = [];
    let timerInterval = null;

    // Request notification permission on load
    if (Notification.permission !== 'granted') {
        Notification.requestPermission();
    }

    startTimersBtn.addEventListener('click', () => {
        const inputText = timerInput.value.trim();
        if (inputText) {
            parseAndStartTimers(inputText);
        }
    });

    function parseAndStartTimers(text) {
        // Clear existing timers
        timers.forEach(t => clearInterval(t.interval));
        timers = [];
        timersList.innerHTML = '';

        const lines = text.split('\n');
        const timerRegex = /\[(.*?)\]\s*(.*)/;

        lines.forEach(line => {
            const match = line.match(timerRegex);
            if (match) {
                const time = match[1];
                const description = match[2];
                createTimer(time, description);
            }
        });

        if (timers.length > 0 && !timerInterval) {
            timerInterval = setInterval(updateTimers, 1000);
        }
    }

    function createTimer(time, description) {
        let endTime;
        const now = new Date();

        if (time.startsWith('+')) {
            // Elapsed time
            endTime = new Date(now.getTime());
            const timeStr = time.slice(1); // remove '+'
            let secondsToAdd = 0;

            const hourMatch = timeStr.match(/(\d+)h/);
            const minMatch = timeStr.match(/(\d+)m/);
            const secMatch = timeStr.match(/(\d+)s/);
            const colonMatch = timeStr.match(/(\d+):(\d+)/);

            if (colonMatch) {
                const hours = parseInt(colonMatch[1], 10);
                const minutes = parseInt(colonMatch[2], 10);
                secondsToAdd = (hours * 3600) + (minutes * 60);
            } else {
                if (hourMatch) {
                    secondsToAdd += parseInt(hourMatch[1], 10) * 3600;
                }
                if (minMatch) {
                    secondsToAdd += parseInt(minMatch[1], 10) * 60;
                }
                if (secMatch) {
                    secondsToAdd += parseInt(secMatch[1], 10);
                }
            }

            endTime.setSeconds(now.getSeconds() + secondsToAdd);
        } else {
            // Specific time
            const [hours, minutes] = time.split(':').map(Number);
            endTime = new Date();
            endTime.setHours(hours, minutes, 0, 0);
        }

        const timer = {
            endTime,
            description,
            element: createTimerElement(description)
        };
        timers.push(timer);
    }

    function createTimerElement(description) {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${description}</span>
            <span class="time-remaining"></span>
        `;
        timersList.appendChild(li);
        return li;
    }

    function updateTimers() {
        const now = new Date();
        let allTimersCompleted = true;

        timers.forEach(timer => {
            if (timer.completed) return;
            allTimersCompleted = false;

            const remaining = timer.endTime - now;

            if (remaining <= 0) {
                timer.completed = true;
                timer.element.classList.add('completed');
                timer.element.querySelector('.time-remaining').textContent = 'Done!';
                showNotification(timer.description);
            } else {
                const seconds = Math.floor((remaining / 1000) % 60);
                const minutes = Math.floor((remaining / 1000 / 60) % 60);
                const hours = Math.floor((remaining / (1000 * 60 * 60)) % 24);
                timer.element.querySelector('.time-remaining').textContent = 
                    `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
            }
        });

        if (allTimersCompleted) {
            clearInterval(timerInterval);
            timerInterval = null;
        }
    }

    function showNotification(description) {
        if (Notification.permission === 'granted') {
            new Notification('Timer Finished!', {
                body: description,
            });
        }
    }
});
