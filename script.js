let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

function addTransaction(){
    const text = document.getElementById('text').value.trim();
    const amount = +document.getElementById('amount').value;

    if(text === '' || amount === 0){
        alert('Please enter valid description and amount');
        return;
    }

    const transaction = {
        id: Date.now(),
        text,
        amount
    };

    transactions.push(transaction);
    updateLocalStorage();
    renderTransactions();

    document.getElementById('text').value = '';
    document.getElementById('amount').value = '';
}

function renderTransactions(){
    const list = document.getElementById('list');
    list.innerHTML = '';

    transactions.forEach(transaction => {
        const sign = transaction.amount < 0 ? '-' : '+';
        const item = document.createElement('li');
        item.classList.add(transaction.amount < 0 ? 'minus' : 'plus');

        item.innerHTML = `
            ${transaction.text} 
            <span>${sign}₹${Math.abs(transaction.amount).toFixed(2)}</span>
            <button class="delete-btn" onclick="removeTransaction(${transaction.id})">X</button>
        `;

        list.appendChild(item);
    });

    updateValues();
}

function updateValues(){
    const amounts = transactions.map(t => t.amount);

    const total = amounts.reduce((acc, item) => acc + item, 0).toFixed(2);
    const income = amounts.filter(item => item > 0)
                          .reduce((acc, item) => acc + item, 0)
                          .toFixed(2);
    const expense = (amounts.filter(item => item < 0)
                            .reduce((acc, item) => acc + item, 0) * -1)
                            .toFixed(2);

    document.getElementById('balance').innerText = `₹${total}`;
    document.getElementById('income').innerText = `₹${income}`;
    document.getElementById('expense').innerText = `₹${expense}`;
}

function removeTransaction(id){
    transactions = transactions.filter(transaction => transaction.id !== id);
    updateLocalStorage();
    renderTransactions();
}

function updateLocalStorage(){
    localStorage.setItem('transactions', JSON.stringify(transactions));
}

renderTransactions();
