PS C:\Users\vital\OneDrive\Desktop\10x\vitali> node delivery.js
               
        შეკვეთის ჯამი: 40 ლარი
        თქვენი შეკვეთის მიტანის საფასური: 8 ლარი
        სულ გადასახდელია: 48 ლარი

        // წევრის შემთხვევაში
        PS C:\Users\vital\OneDrive\Desktop\10x\vitali> node delivery.js

        შეკვეთის ჯამი: 40 ლარი
        თქვენი შეკვეთის მიტანა უფასოა! 
        სულ გადასახდელია: 40 ლარი

        // დიდი შეკვეთა
        PS C:\Users\vital\OneDrive\Desktop\10x\vitali> node delivery.js

        შეკვეთის ჯამი: 450 ლარი
        თქვენი შეკვეთის მიტანა უფასოა! 
        სულ გადასახდელია: 450 ლარი

        // პატარა შეკვეთა შორს
        PS C:\Users\vital\OneDrive\Desktop\10x\vitali> node delivery.js

        შეკვეთის ჯამი: 25 ლარი
        თქვენი შეკვეთის მიტანის საფასური: 35.5 ლარი
        სულ გადასახდელია: 60.5 ლარი

        // შეცდომა
        C:\Users\vital\OneDrive\Desktop\10x\vitali\delivery.js:30
        სულ გადასახდელია: ${totalAmount}` ლარი) // ამ შემთხვევაში orderAmount გამოტანაც არაფერს დააშავებდა 
                                       ^^

SyntaxError: missing ) after argument list
    at wrapSafe (node:internal/modules/cjs/loader:1900:18)
    at Module._compile (node:internal/modules/cjs/loader:1942:20)
    at Object..js (node:internal/modules/cjs/loader:2108:10)
    at Module.load (node:internal/modules/cjs/loader:1690:32)
    at Module._load (node:internal/modules/cjs/loader:1480:12)
    at wrapModuleLoad (node:internal/modules/cjs/loader:261:19)
    at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:173:5)
    at node:internal/main/run_main_module:33:47


სინტაქსური შეცდომა: ბექტიკის გარეთ ჩაწერილი "ლარი". მარტივად ნაპოვნი შეცდომა
