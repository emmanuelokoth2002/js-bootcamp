const account = {
    name: 'Emmanuel Otieno',
    expenses: [],
    income: [],
    addExpense: function (description, amount) {
        this.expenses.push({
            description: description,
            amount: amount
        })
    },
    addIncome: function (description, amount) {
        this.income.push({
            description: description,
            amount: amount
        })
    },
    getAccountSummary: function () {
        totalIncome = 0
        totalExpenses = 0

        this.income.forEach(function (inc) {
            totalIncome += inc.amount
        })

        this.expenses.forEach(function(expense) {
            totalExpenses += expense.amount
        })

        return `${this.name} has a balance of $${totalIncome - totalExpenses}. $${totalIncome} in income. $${totalExpenses} in expenses.`
    }
}

account.addExpense('Rent', 950)
account.addExpense('Coffee', 2)
account.addIncome('Job', 1000)
console.log(account.getAccountSummary())