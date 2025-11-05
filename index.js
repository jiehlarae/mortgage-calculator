const mortgageAmount = document.querySelector('#mortgage-amount')
const mortgageTerm = document.querySelector('#mortgage-term')
const interestRate = document.querySelector('#interest-rate')
const calculateBtn = document.querySelector('#calculate-btn')
const clearBtn = document.querySelector('#clear-btn')
const mortgageOptions = document.querySelectorAll('input[name="mortgage-options"]')
const emptyResult = document.querySelector('#empty-result')
const completedResult = document.querySelector('#completed-result')
const monthlyRepayments = document.querySelector('#monthly-repayments')
const totalInterest = document.querySelector('#total-interest')
const inputGroups = document.querySelectorAll('.input-group')
const input = document.querySelectorAll('input')
calculateBtn.addEventListener('click', calculatePayments)
clearBtn.addEventListener('click', clearAll)

function mortgageSelected() {
    for (let option of mortgageOptions) {
        if (option.checked) {
            return option.value
        }
    }
}

function getRequiredField() {
    let isChecked = false
    for (let group of inputGroups) {
        let input = group.querySelector('input')
        let inputSymbol = group.querySelector('.input-symbol')
        let error = group.nextElementSibling
        if (!input.value) {
            group.style.border = "1px solid #D73328"
            error.style.display = "block"
            inputSymbol.style.backgroundColor = '#D73328'
            inputSymbol.style.color = "#fff"
        } else {
            error.style.display = "none"
            group.style.border = "1px solid #6B94A8"
            inputSymbol.style.backgroundColor = '#E4F4FD'
            inputSymbol.style.color = "#4E6E7E"
        }
    }

    const radioErrorMessage = document.querySelector('.radio-error-message')
    for (let option of mortgageOptions) {
        if (option.checked) {
            isChecked = true
            break
        }
    }
    if (!isChecked) {
        radioErrorMessage.style.display = "block"
    } else {
        radioErrorMessage.style.display = "none"
    }
}

function getInterestOnlyAmount() {
    let monthlyAmount = (mortgageAmount.value * interestRate.value) / 12 / 100
    let totalAmount = monthlyAmount * mortgageTerm.value * 12
    return [monthlyAmount, totalAmount]
}

function getRepaymentAmount() {
    let monthlyRate = interestRate.value / 12 / 100
    let months = mortgageTerm.value * 12
    let monthlyAmount = mortgageAmount.value * monthlyRate / (1 - Math.pow(1 + monthlyRate, - months))
    let totalAmount = monthlyAmount * months
    return [monthlyAmount, totalAmount]
}

function calculatePayments(e) {
    e.preventDefault()
    getRequiredField()
    const selectedType = mortgageSelected()
    if (selectedType === 'repayment') {
        const repaymentResult = getRepaymentAmount()
        monthlyRepayments.innerHTML = `$${Number(repaymentResult[0]).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
        totalInterest.innerHTML = `$${Number(repaymentResult[1]).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    } else {
        const repaymentResult = getInterestOnlyAmount()
        monthlyRepayments.innerHTML = `$${Number(repaymentResult[0]).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
        totalInterest.innerHTML = `$${Number(repaymentResult[1]).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }
    emptyResult.style.display = "none"
    completedResult.style.display = "block"
}

function clearAll() {
    mortgageAmount.value = ''
    mortgageTerm.value = ''
    interestRate.value = ''
    for (let option of mortgageOptions) {
        option.checked = false
    }
}