import supabase from "./config/supabase.js";

function dateGenerator() {
    const year = "2025";
    let month = Math.ceil(Math.random() * 12);
    if (month < 10) month = `0${month}`;
    else month = `${month}`;

    let day = Math.ceil(Math.random() * 28);
    if (day < 10) day = `0${day}`;
    else day = `${day}`;

    const date = `${year}-${month}-${day}`;

    return date;
}

function amountGenerator() {
    return (Math.random() * 100).toPrecision(2);
}

function categoryGenerator() {
    const categories = ["Food", "Tech", "Gadget", "Course", "Accessory"];
    const index = Math.floor(Math.random() * categories.length);

    return categories[index];
}

function generateSeedData(n) {
    let seedData = [];

    for (let i = 0; i < n; i++) {
        const seedElement = {
            user_id: "923c774d-e64f-46a9-860c-7bcad130ca81",
            spent_at: dateGenerator(),
            amount: amountGenerator(),
            category: categoryGenerator(),
        };
        seedData.push(seedElement);
    }

    return seedData;
}

const n = Number(process.argv[2]);

const seedData = generateSeedData(n);
console.log(seedData);

await supabase.from("expenses").insert(seedData).select();
