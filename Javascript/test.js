function switchTab(tabName) {
    // លាក់ content ទាំងអស់
    document.getElementById('section-category').classList.remove('active');
    document.getElementById('section-ticket').classList.remove('active');
    
    // ដក active class ពីប៊ូតុងទាំងអស់
    document.getElementById('btn-category').classList.remove('active');
    document.getElementById('btn-ticket').classList.remove('active');

    // បង្ហាញ content និងប៊ូតុងដែលបានជ្រើសរើស
    if(tabName === 'category') {
        document.getElementById('section-category').classList.add('active');
        document.getElementById('btn-category').classList.add('active');
    } else if(tabName === 'ticket') {
        document.getElementById('section-ticket').classList.add('active');
        document.getElementById('btn-ticket').classList.add('active');
    }
}

function createTicket(serviceName) {
    alert("អ្នកបានបង្កើត Ticket សម្រាប់សេវាកម្ម: " + serviceName);
}