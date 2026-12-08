const bill = document.getElementById('bill');
const tip = document.getElementById('tip');
const persons = document.getElementById('persons');
const billError = document.querySelector('.bill__error');
const personsError = document.querySelector('.persons__error');
const btns = document.querySelectorAll('.btns__btn');

let valueBill;
let valuePersons;
let percentBtn = 0;

bill.addEventListener('input', () => {
    if (bill.validity.valid) {
        billError.textContent = '';
        billError.className = 'bill__error';
        valueBill = parseFloat(bill.value);
    } else {
        showErrorBill();
        valueBill = 0;
    }

    calculate();
});

persons.addEventListener('input', () => {
    if (persons.validity.valid) {
        personsError.textContent = '';
        personsError.className = 'persons__error';
        valuePersons = parseFloat(persons.value);
    } else {
        showErrorPersons();
        valuePersons = 0;
    }

    calculate();
});

function showErrorBill() {
    if (bill.validity.rangeUnderflow) {
        billError.textContent = "Сan't be 0 or <0";
    }
}

function showErrorPersons() {
    if (persons.validity.rangeUnderflow) {
        personsError.textContent = "Can't be 0 or <0";
    }   
}

function activeBtn() {
    btns.forEach((btn) => {
        btn.addEventListener('click', () => {
            btns.forEach((b) => {
                b.classList.remove('btns__btn--active');
                tip.value = '';
            });
            btn.classList.add('btns__btn--active');
            percentBtn = Number(btn.dataset.value);

            calculate();
        });
    });
    tip.addEventListener('input', () => {
        btns.forEach((btn) => {
            btn.classList.remove('btns__btn--active');
        });
        percentBtn = Number(tip.value);

        calculate();
    });
}

const rsltTip = document.querySelector('.result__tip-person');
const rsltTotal = document.querySelector('.result__total-person');
const rsltBtn = document.querySelector('.result__btn')

function calculate() {
    if (valueBill > 0 && valuePersons > 0 && percentBtn > 0) {
        const tipCheck = valueBill * percentBtn / 100;

        rsltTip.textContent = `$${(tipCheck / valuePersons).toFixed(2)}`;
        rsltTotal.textContent = `$${((valueBill + tipCheck) / valuePersons).toFixed(2)}`;

        rsltBtn.classList.add('result__btn--active');
    } else {
        rsltTip.textContent = '$0.00';
        rsltTotal.textContent = '$0.00';
        rsltBtn.classList.remove('result__btn--active');
    }
}

function reset() {
    rsltBtn.addEventListener('click', () => {
        bill.value = '';
        tip.value = '';
        persons.value = '';
        valueBill = 0;
        percentBtn = 0;
        valuePersons = 0;
        btns.forEach((btn) => btn.classList.remove('btns__btn--active'));

        calculate();
    });
}

reset();
activeBtn();
