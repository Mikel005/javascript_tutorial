let option = Number(prompt(`ATM MENU,

    1. check balance,
    2. withdraw funds,
    3. deposit funds,
    4. Exit,

    `));

    switch (option) {
        case 1:
        alert(`your balance is £500,000`)
        break;
        case 2:
        let accountType = Number(prompt(`enter your account type: 1. savings, 2. current`));
        switch (accountType) {
            case 1:
            let savingsAmount = Number(prompt(`enter amount to withdraw:`));
    //         if (savingsAmount <= 500000){
    //             alert(`Withdrawal successful`);
    //     // }
            alert(`you have sucessfully withdrawn £${savingsAmount} from your savings account`)
            break;
            case 2:
            let currentAmount = Number(prompt(`enter amount to withdraw:`));
            alert(`you have sucessfully withdrawn £${currentAmount} from your current account`)
            break;
            default:
            alert(`invalid account type`);
        }
        break;
        case 3:
        alert(`you have selected to deposit funds`);
        break;
        case 4:
        alert(`thank you for banking with us`);
        break;
        default:
        alert(`invalid option`);
    }
