type Payment = 
    | { type: "cash" }
    | { type: "card", last4: string }
    | { type: "upi", upiId: string };

function describe(p: Payment): string {
    switch (p.type) {
        case "cash":
            return "Cash payment";
        case "card":
            return `Card payment ending in ${p.last4}`;
        case "upi":
            return `UPI payment with ID ${p.upiId}`;
    }
}

console.log(describe({ type: "cash" }));
console.log(describe({ type: "card", last4: "4242" }));
console.log(describe({ type: "upi", upiId: "user@okaxis" }));