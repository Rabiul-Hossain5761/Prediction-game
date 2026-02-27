function selectDigit(num){
    document.getElementById("inputDigit").value = num;
}
function selectAmount(amount){
    document.getElementById("inputAmount").value = amount;
}


document.getElementById("startProcess").addEventListener("click",function(){
    let random = Math.floor(Math.random() * 3) + 1;

    document.getElementById("genNumber").value=random;

    let balanceElement = document.getElementById("balance");
    let balance = balanceElement.innerText;
    let currentBalance = Number(balance);


    let userNum = document.getElementById("inputDigit").value;
    let userDigit = Number(userNum);
    let userAmount = document.getElementById("inputAmount").value;
    let userMoney = Number(userAmount);

    let output = document.getElementById("result");

    if(currentBalance<userMoney){
        alert("Invalid amount");
        return;
    }

    if(userDigit === random){
        console.log("correct");
        const newBalance = currentBalance + userMoney;
        balanceElement.innerText= newBalance;
        output.innerText = "You are Winner,You Win" + userMoney;

    }
    else{
        const newBalance = currentBalance - userMoney;
        balanceElement.innerText= newBalance;
        output.innerText ="Better luck next time, You Lost " + userMoney;
    }
    if(userNum === ''){
        alert("Please select your Digit")
    }
    else if(userAmount === ''){
        alert("Please select your amount")
    }


})