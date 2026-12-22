function makeWallet(start = 0)  {
    let bal = start > 0 ? start : 0;

    return {
        add(x) {
            bal += x;
            return bal;
        },

        spend(x) {
            if (x > bal) {
                return false;
            }

            bal -= x;
            return true;
        },

        balance() {
            return bal;
        }
    };
}

const myWallet = makeWallet(100);

console.log(myWallet.balance());
console.log(myWallet.add(50));
console.log(myWallet.spend(30));
console.log(myWallet.balance());

console.log(myWallet.spend(200));
console.log(myWallet.balance());

myWallet.currentBalance = 9999; 
console.log(myWallet.balance());