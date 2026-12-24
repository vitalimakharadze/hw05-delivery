/* 
პროგრამის აღწერა:
ეს პროგრამა ითვლის შეკვეთის მიტანის საფასურს და საბოლოო ღირებულებას.
საფასურის წესები:
1. კლუბის წევრებისთვის (isMember = true) მიტანა უფასოა (0 ლარი).
2. 50 ლარზე მეტი ღირებულების შეკვეთისთვის მიტანა უფასოა (0 ლარი).
3. სხვა შემთხვევაში: 3 პლუს 0.5 ლარი ყოველ კილომეტრზე.
*/

// data
let orderAmount = 40;
let distanceKm = 10;
let isMember = false;

// calculation
if (isMember || orderAmount > 50) {
    deliveryFee = 0;
} else {
    deliveryFee = 3 + distanceKm * 0.5;
}

// decision
const totalAmount = orderAmount + deliveryFee;

// result
if (deliveryFee === 0) {
    console.log (`
        შეკვეთის ჯამი: ${orderAmount} ლარი
        თქვენი შეკვეთის მიტანა უფასოა! 
        სულ გადასახდელია: ${totalAmount} ლარი`) // ამ შემთხვევაში orderAmount გამოტანაც არაფერს დააშავებდა 
} else {
    console.log (`
        შეკვეთის ჯამი: ${orderAmount} ლარი
        თქვენი შეკვეთის მიტანის საფასური: ${deliveryFee} ლარი
        სულ გადასახდელია: ${totalAmount} ლარი
        `)
}

