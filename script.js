// HTML要素の取得
const balanceEl = document.getElementById('balance');
const itemNameEl = document.getElementById('item-name');
const itemAmountEl = document.getElementById('item-amount');
const incomeBtn = document.getElementById('add-income');
const expenseBtn = document.getElementById('add-expense');
const historyListEl = document.getElementById('history-list');
const clearBtn = document.getElementById('clear-data');

// アプリの状態（データ）
let balance = 0;
let transactions = [];

// 初期化関数：スマホに保存されているデータを読み込む
function init() {
const savedBalance = localStorage.getItem('pocketMoneyBalance');
const savedTransactions = localStorage.getItem('pocketMoneyTransactions');

if (savedBalance) {
    balance = parseInt(savedBalance);
}
if (savedTransactions) {
    transactions = JSON.parse(savedTransactions);
}

updateUI();
}

// 画面(UI)を更新する関数
function updateUI() {
// 残高の表示更新
balanceEl.innerText = ¥${balance.toLocaleString()};

// 履歴リストの表示更新（一度全部消してから再描画）
historyListEl.innerHTML = '';

// 最新のものが上に来るように逆順で表示
transactions.slice().reverse().forEach(ts => {
    const li = document.createElement('li');
    li.classList.add(ts.type); // 'income' か 'expense'

    const sign = ts.type === 'income' ? '+' : '-';
    
    li.innerHTML = `
        <div class="hist-text">
            <span class="hist-item">${ts.name}</span>
            <span class="hist-date">${ts.date}</span>
        </div>
        <span class="hist-amount">${sign} ¥${ts.amount.toLocaleString()}</span>
    `;
    historyListEl.appendChild(li);
});
}

// データをスマホに保存する関数
function saveData() {
localStorage.setItem('pocketMoneyBalance', balance);
localStorage.setItem('pocketMoneyTransactions', JSON.stringify(transactions));
}

// 取引を追加する関数（typeは 'income' か 'expense'）
function addTransaction(type) {
const name = itemNameEl.value;
const amount = parseInt(itemAmountEl.value);

// バリデーション（入力チェック）
if (name.trim() === '' || isNaN(amount) || amount <= 0) {
    alert('正しい品名と金額（1円以上）を入力してください');
    return;
}

// 計算
if (type === 'income') {
    balance += amount;
} else {
    balance -= amount;
}

// データの追加
const now = new Date();
const dateStr = `${now.getMonth()+1}/${now.getDate()} ${now.getHours()}:${now.getMinutes()}`;

const newTransaction = {
    id: Date.now(), // ユニークなID
    name: name,
    amount: amount,
    type: type,
    date: dateStr
};

transactions.push(newTransaction);

// 画面更新、保存、入力欄のクリア
updateUI();
saveData();
itemNameEl.value = '';
itemAmountEl.value = '';
// キーボードを閉じる
document.activeElement.blur(); 
}

// イベントリスナー（ボタンが押されたときの動き）
incomeBtn.addEventListener('click', () => addTransaction('income'));
expenseBtn.addEventListener('click', () => addTransaction('expense'));

// データを全削除する機能
clearBtn.addEventListener('click', () => {
if(confirm('本当にすべての履歴を削除して残高を0にしますか？')) {
localStorage.removeItem('pocketMoneyBalance');
localStorage.removeItem('pocketMoneyTransactions');
balance = 0;
transactions = [];
updateUI();
}
});

// アプリ起動時に初期化を実行
init();
