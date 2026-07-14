// ডাটাবেজ খালি থাকলে নতুন একটা লিস্ট তৈরি করবে
if (!localStorage.getItem('khataDB')) {
    localStorage.setItem('khataDB', JSON.stringify([]));
}

// হিসাব যোগ করার ফাংশন
function addHisaab(type) {
    let name = document.getElementById('custName').value;
    let phone = document.getElementById('custPhone').value;
    let amount = parseFloat(document.getElementById('amount').value);

    if (!name || !phone || !amount) {
        alert("দয়া করে সব ঘর পূরণ করুন!");
        return;
    }

    let db = JSON.parse(localStorage.getItem('khataDB'));
    
    // কাস্টমার আগে থেকেই আছে কিনা চেক করা
    let customer = db.find(c => c.phone === phone);

    if (!customer) {
        // নতুন কাস্টমার হলে
        customer = { name: name, phone: phone, totalBaki: 0, history: [] };
        db.push(customer);
    }

    let date = new Date().toLocaleDateString('bn-BD');

    if (type === 'baki') {
        customer.totalBaki += amount;
        customer.history.push(`${date} তারিখে বাকি: ${amount} টাকা`);
        alert(`${name} এর অ্যাকাউন্টে ${amount} টাকা বাকি যোগ হয়েছে। কাস্টমারের ফোনে SMS যাবে।`);
    } else {
        customer.totalBaki -= amount;
        customer.history.push(`${date} তারিখে জমা: ${amount} টাকা`);
        alert(`${name} এর কাছ থেকে ${amount} টাকা জমা নেওয়া হয়েছে। কাস্টমারের ফোনে SMS যাবে।`);
    }

    // ডেটা আপডেট করে সেভ করা
    localStorage.setItem('khataDB', JSON.stringify(db));

    // ফর্ম খালি করা
    document.getElementById('custName').value = '';
    document.getElementById('custPhone').value = '';
    document.getElementById('amount').value = '';
}

// কাস্টমার সার্চ করার ফাংশন
function searchCustomer() {
    let searchInput = document.getElementById('searchInput').value;
    let db = JSON.parse(localStorage.getItem('khataDB'));
    
    let customer = db.find(c => c.name.includes(searchInput) || c.phone.includes(searchInput));
    let resultArea = document.getElementById('searchResult');

    if (customer) {
        resultArea.style.display = 'block';
        resultArea.innerHTML = `
            <strong>নাম:</strong> ${customer.name} <br>
            <strong>মোবাইল:</strong> ${customer.phone} <br>
            <strong style="color: red;">মোট বাকি: ${customer.totalBaki} টাকা</strong> <br>
            <hr>
            <strong>রেকর্ড:</strong> <br>
            ${customer.history.join('<br>')}
        `;
    } else {
        resultArea.style.display = 'block';
        resultArea.innerHTML = `<span style="color: red;">কোনো কাস্টমার পাওয়া যায়নি!</span>`;
    }
}