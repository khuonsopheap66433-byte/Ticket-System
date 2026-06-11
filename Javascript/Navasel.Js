const taskPool = ["ដោះស្រាយបញ្ហាគណនី", "បើកគណនីថ្មី", "ដកប្រាក់សាច់ប្រាក់", "ដាក់ប្រាក់សន្សំ", "ប្រឹក្សាយោបល់កម្ចី"];
        let currentNumber = 10;
        let pendingCount = 3;

        function nextTicket() {
            const displayNum = document.getElementById('current-number-display');
            const displayTask = document.getElementById('current-task-display');
            const recentList = document.getElementById('recent-ticket-list');
            const pendingDisplay = document.getElementById('pending-count-display');

            const oldNumber = String(currentNumber).padStart(2, '0');
            const oldTask = displayTask.innerText;

            const newRow = document.createElement('div');
            newRow.className = 'ticket-row';
            newRow.innerHTML = `
                <span class="ticket-id">${oldNumber}</span>
                <span class="ticket-desc">${oldTask}</span>
                <span class="status-badge-small">Approved</span>
            `;
            recentList.insertBefore(newRow, recentList.firstChild);

            if (recentList.children.length > 5) {
                recentList.removeChild(recentList.lastChild);
            }

            currentNumber++;
            displayNum.innerText = currentNumber;

            const randomTask = taskPool[Math.floor(Math.random() * taskPool.length)];
            displayTask.innerText = randomTask;

            if (pendingCount > 0) {
                pendingCount--;
                pendingDisplay.innerText = pendingCount;
            } else {
                pendingDisplay.innerText = Math.floor(Math.random() * 4);
            }

            triggerPulseEffect(displayNum);
        }

        function recallNumber() {
            const displayNum = document.getElementById('current-number-display');
            triggerPulseEffect(displayNum);
        }

        function triggerPulseEffect(element) {
            element.classList.add('pulse-animation');
            setTimeout(() => {
                element.classList.remove('pulse-animation');
            }, 500); 
        }

        function updateClock() {
            const now = new Date();
            const day = String(now.getDate()).padStart(2, '0');
            const month = String(now.getMonth() + 1).padStart(2, '0');
            const year = now.getFullYear();
            document.getElementById('live-date').innerText = `${day}-${month}-${year}`;

            const hours = String(now.getHours()).padStart(2, '0');
            const minutes = String(now.getMinutes()).padStart(2, '0');
            const seconds = String(now.getSeconds()).padStart(2, '0');
            document.getElementById('live-time').innerText = `${hours}:${minutes}:${seconds}`;
        }

        setInterval(updateClock, 1000);
        updateClock();