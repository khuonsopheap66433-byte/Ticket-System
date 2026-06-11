
        // បញ្ជីទិន្នន័យ Ticket ក្នុងប្រព័ន្ធ
        let ticketList = [
            { id: "10", category: "ដោះស្រាយបញ្ហាគណនី", status: "Approved", date: "2026-06-04", time: "01:02:50", action: "Completed" },
            { id: "09", category: "បើកគណនី", status: "Approved", date: "2026-06-04", time: "00:52:27", action: "Completed" },
            { id: "08", category: "ដកប្រាក់", status: "Approved", date: "2026-06-04", time: "00:30:50", action: "Completed" }
        ];

        let ticketTemplate = "";
        let navaselTemplate = "";

        // ១. ទាញយកឯកសារ Ticketmanagement.html
        fetch("/HTML/Ticketmanagement.html")
            .then(response => response.text())
            .then(data => {
                ticketTemplate = data;
                renderTicketTable();
            })
            .catch(err => console.error("Error loading Ticket Management:", err));

        // ២. 💡 ស្គាល់ និងទាញយកឯកសារ Navasel.html មកកប់ទុកក្នុង Memory
        fetch("/HTML/Navasel.html")
            .then(response => response.text())
            .then(data => {
                navaselTemplate = data;
            })
            .catch(err => console.error("Error loading Navasel HTML:", err));


        function openPrintModal(categoryName) {
            const now = new Date();
            const currentDate = now.toISOString().split('T')[0];
            const currentTime = now.toTimeString().split(' ')[0];
            
            const nextId = ticketList.length + 1;
            const ticketId = nextId < 10 ? '0' + nextId : String(nextId);

            document.getElementById('modal-ticket-id').innerText = ticketId;
            document.getElementById('modal-service-name').innerText = categoryName;
            document.getElementById('modal-date').innerText = currentDate;
            document.getElementById('modal-time').innerText = currentTime;

            document.getElementById('printModal').classList.add('show');
        }

        function closePrintModal() {
            document.getElementById('printModal').classList.remove('show');
        }

        function executePrint() {
            window.print();

            const ticketId = document.getElementById('modal-ticket-id').innerText;
            const serviceName = document.getElementById('modal-service-name').innerText;
            const dateStr = document.getElementById('modal-date').innerText;
            const timeStr = document.getElementById('modal-time').innerText;

            const newTicket = {
                id: ticketId,
                category: serviceName,
                status: "Pending", // ដាក់ត្រឹម Pending សិន មុនពេល Counter ចុច Approve ហៅ
                date: dateStr,
                time: timeStr,
                action: "In Progress"
            };

            ticketList.unshift(newTicket);
            renderTicketTable();
            closePrintModal();
            switchTab('navasel'); // ពេលព្រីនហើយ ឱ្យវារត់ទៅបង្ហាញលើផ្ទាំងទូរទស្សន៍ Navasel ភ្លាម
        }

        function renderTicketTable() {
            const managementContainer = document.getElementById("Management");
            if (!managementContainer || !ticketTemplate) return;

            managementContainer.innerHTML = ticketTemplate;
            const tbody = managementContainer.querySelector("table tbody");
            if (!tbody) return;

            tbody.innerHTML = "";
            ticketList.forEach(ticket => {
                const statusClass = ticket.status.toLowerCase() === "approved" ? "status approved" : "status pending";
                const row = `
                    <tr>
                        <td><strong>TICKET-${ticket.id}</strong></td>
                        <td>${ticket.category}</td>
                        <td><span class="${statusClass}">${ticket.status}</span></td>
                        <td>${ticket.date}</td>
                        <td>${ticket.time}</td>
                        <td>${ticket.action}</td>
                    </tr>
                `;
                tbody.innerHTML += row;
            });
        }

        // ៣. 💡 អនុគមន៍កែច្នៃចាក់ទិន្នន័យផ្សាយផ្ទាល់ចូលទៅក្នុងកូដរបស់ Navasel.html
        function renderNavaselDisplay() {
            const container = document.getElementById("NavaselContainer");
            if (!container || !navaselTemplate) return;

            // ញាត់គ្រោងឆ្អឹង Navasel ចូល Tab ទី៣
            container.innerHTML = navaselTemplate;

            // កំណត់ទិន្នន័យ Now Calling (យក Ticket លើគេបង្អស់ដែលបាន Approve)
            const approvedTickets = ticketList.filter(t => t.status === "Approved");
            const pendingTickets = ticketList.filter(t => t.status === "Pending");

            if (approvedTickets.length > 0) {
                document.getElementById('active-number').innerText = approvedTickets[0].id;
                document.getElementById('active-service').innerText = approvedTickets[0].category;
            }

            // បង្ហាញចំនួន Pending Tickets ជាក់ស្ដែងលើ Dashboard
            document.getElementById('pending-count').innerText = pendingTickets.length;

            // ចាក់បញ្ជី Recent Tickets (៥ លេខចុងក្រោយ)
            const recentListContainer = document.getElementById('recent-list');
            if (recentListContainer) {
                recentListContainer.innerHTML = "";
                // យកតែ ៥ ធាតុដំបូងមកបង្ហាញ
                ticketList.slice(0, 5).forEach(ticket => {
                    const itemHTML = `
                        <div class="recent-item">
                            <span class="item-id">${ticket.id}</span>
                            <span class="item-name">${ticket.category}</span>
                            <span class="item-status">${ticket.status}</span>
                        </div>
                    `;
                    recentListContainer.innerHTML += itemHTML;
                });
            }
        }

        // ៤. អនុគមន៍ប្ដូរ Tab លាក់/បង្ហាញ
        function switchTab(tabName) {
            document.getElementById('section-category').classList.remove('active');
            document.getElementById('section-ticket').classList.remove('active');
            document.getElementById('section-navasel').classList.remove('active');
            document.getElementById('btn-category').classList.remove('active');
            document.getElementById('btn-ticket').classList.remove('active');
            document.getElementById('btn-navasel').classList.remove('active');

            if(tabName === 'category') {
                document.getElementById('section-category').classList.add('active');
                document.getElementById('btn-category').classList.add('active');
            } else if(tabName === 'ticket') {
                document.getElementById('section-ticket').classList.add('active');
                document.getElementById('btn-ticket').classList.add('active');
                renderTicketTable();
            } else if(tabName === 'navasel') {
                document.getElementById('section-navasel').classList.add('active');
                document.getElementById('btn-navasel').classList.add('active');
                renderNavaselDisplay(); // ហៅឱ្យចាក់ទិន្នន័យចូលផ្ទាំងទូរទស្សន៍
            }
        }   
  