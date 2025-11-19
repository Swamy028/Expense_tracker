const button=document.getElementById("add-button");
const table=document.querySelector(".transaction-table");

button.onclick=()=>{
    const date=document.querySelector(".date-ip").value;
    const amount=document.querySelector(".amount-ip").value;
    const txntype=document.querySelector(".txn-ip").value;
    console.log(date);
    console.log(amount);
    console.log(typeof amount);
    console.log(txntype);

    const amt = parseFloat(amount);
    if (date !== "" && !isNaN(amt) && amt > 0 && (txntype === 'Income' || txntype === 'Expense')) {
        addRow(amt, date, txntype);
        updateBalance(amt, txntype);
    } else {
        alert("Please enter a valid date, positive amount, and transaction type.");
    }


}


function updateBalance(amount,txntype,rev=false){
    let icm=document.getElementById("ttl-icm");
    let bal=document.getElementById("bal");
    let exp=document.getElementById("ttl-exp");

    const sign=rev?-1:1;

  

    if(txntype==='Income'){
        
        icm.textContent=parseFloat(icm.textContent||0)+sign*amount;
        bal.textContent=parseFloat(bal.textContent||0)+sign*amount;

    }else{
        exp.textContent=parseFloat(exp.textContent||0)+sign*amount;
        bal.textContent=parseFloat(bal.textContent||0)-sign*amount;
    }
}

function addRow(amount,date,txntype){
    const newrow=document.createElement('tr');

    const amountcell=document.createElement('td');
    amountcell.textContent=amount;

    const txntypecell=document.createElement('td');
    txntypecell.textContent=txntype;
    
    const datecell=document.createElement('td');
    datecell.textContent=date;

    const bincell=document.createElement('td');
    const buton=document.createElement('button');
    buton.classList.add("delete-btn");

    buton.textContent="🗑️";
    bincell.appendChild(buton);

   
    
    newrow.appendChild(amountcell);
    newrow.appendChild(txntypecell);
    newrow.appendChild(datecell);
    newrow.appendChild(bincell);

    table.appendChild(newrow);

    
    buton.onclick=()=>{
        newrow.remove();
        updateBalance(amount,txntype,true);
    }
}
