
// LAPTOP DATABASE
// Sample data for demonstration purposes

const laptops = [
    {
        id: 1,
        name: "Dell Inspiron 15",
        brand: "Dell",
        processor: "Intel Core i5-1335U",
        ram: 8,
        storage: 512,
        display: "15.6 inch FHD",
        battery: 8,
        price: 55000,
        gpu: "Intel Iris Xe",
        weight: 1.65
    },
    {
        id: 2,
        name: "HP Pavilion 15",
        brand: "HP",
        processor: "Intel Core i7-1355U",
        ram: 16,
        storage: 512,
        display: "15.6 inch FHD",
        battery: 9,
        price: 72000,
        gpu: "Intel Iris Xe",
        weight: 1.75
    },
    {
        id: 3,
        name: "Lenovo IdeaPad Slim 5",
        brand: "Lenovo",
        processor: "AMD Ryzen 7 7730U",
        ram: 16,
        storage: 1024,
        display: "14 inch WUXGA",
        battery: 10,
        price: 68000,
        gpu: "AMD Radeon Graphics",
        weight: 1.46
    },
    {
        id: 4,
        name: "ASUS Vivobook 16",
        brand: "ASUS",
        processor: "Intel Core i5-13420H",
        ram: 16,
        storage: 512,
        display: "16 inch WUXGA",
        battery: 8,
        price: 62000,
        gpu: "Intel UHD Graphics",
        weight: 1.88
    },
    {
        id: 5,
        name: "Acer Aspire 7",
        brand: "Acer",
        processor: "AMD Ryzen 5 5500U",
        ram: 8,
        storage: 512,
        display: "15.6 inch FHD",
        battery: 7,
        price: 49000,
        gpu: "NVIDIA GTX 1650",
        weight: 2.1
    },
    {
        id: 6,
        name: "Apple MacBook Air M2",
        brand: "Apple",
        processor: "Apple M2",
        ram: 8,
        storage: 256,
        display: "13.6 inch Retina",
        battery: 18,
        price: 85000,
        gpu: "Integrated 8-core GPU",
        weight: 1.24
    }
];


// GET HTML ELEMENTS

const laptop1 = document.getElementById("laptop1");
const laptop2 = document.getElementById("laptop2");

const preview1 = document.getElementById("preview1");
const preview2 = document.getElementById("preview2");

const compareBtn = document.getElementById("compareBtn");
const resetBtn = document.getElementById("resetBtn");

const searchInput = document.getElementById("searchInput");
const results = document.getElementById("results");
const tableBody = document.getElementById("tableBody");
const message = document.getElementById("message");


// POPULATE DROPDOWNS

function populateDropdowns(filter = "") {

    const selected1 = laptop1.value;
    const selected2 = laptop2.value;

    const filteredLaptops = laptops.filter(laptop =>
        laptop.name.toLowerCase().includes(filter.toLowerCase()) ||
        laptop.brand.toLowerCase().includes(filter.toLowerCase())
    );

    [laptop1, laptop2].forEach((dropdown, index) => {

        dropdown.innerHTML = '<option value="">Choose a laptop</option>';

        filteredLaptops.forEach(laptop => {

            const option = document.createElement("option");

            option.value = laptop.id;
            option.textContent = laptop.name;

            dropdown.appendChild(option);

        });

        // Restore existing selection if still available

        const previousValue = index === 0 ? selected1 : selected2;

        if (filteredLaptops.some(laptop =>
            laptop.id == previousValue
        )) {
            dropdown.value = previousValue;
        }

    });

}


// FIND LAPTOP BY ID

function getLaptop(id) {

    return laptops.find(laptop => laptop.id == id);

}


// DISPLAY SELECTED LAPTOP PREVIEW

function showPreview(dropdown, preview) {

    const laptop = getLaptop(dropdown.value);

    if (!laptop) {

        preview.textContent = "Select a laptop to view details";

        return;

    }

    preview.innerHTML = `
        <strong>${laptop.name}</strong><br>
        Processor: ${laptop.processor}<br>
        RAM: ${laptop.ram} GB<br>
        Price: ₹${laptop.price.toLocaleString("en-IN")}
    `;

    results.classList.add("hidden");

    message.textContent = "";

}


// DROPDOWN EVENTS

laptop1.addEventListener("change", () => {

    showPreview(laptop1, preview1);

});

laptop2.addEventListener("change", () => {

    showPreview(laptop2, preview2);

});


// SEARCH LAPTOPS

searchInput.addEventListener("input", () => {

    populateDropdowns(searchInput.value);

    showPreview(laptop1, preview1);
    showPreview(laptop2, preview2);

});


// COMPARISON DATA

const specifications = [

    {
        label: "Brand",
        key: "brand",
        unit: "",
        higherIsBetter: null
    },
    {
        label: "Processor",
        key: "processor",
        unit: "",
        higherIsBetter: null
    },
    {
        label: "RAM",
        key: "ram",
        unit: " GB",
        higherIsBetter: true
    },
    {
        label: "Storage",
        key: "storage",
        unit: " GB",
        higherIsBetter: true
    },
    {
        label: "Display",
        key: "display",
        unit: "",
        higherIsBetter: null
    },
    {
        label: "Battery Life",
        key: "battery",
        unit: " hours",
        higherIsBetter: true
    },
    {
        label: "Graphics",
        key: "gpu",
        unit: "",
        higherIsBetter: null
    },
    {
        label: "Weight",
        key: "weight",
        unit: " kg",
        higherIsBetter: false
    },
    {
        label: "Price",
        key: "price",
        unit: "",
        higherIsBetter: false,
        currency: true
    }

];


// COMPARE TWO LAPTOPS

function compareLaptops() {

    const first = getLaptop(laptop1.value);
    const second = getLaptop(laptop2.value);

    message.textContent = "";

    if (!first || !second) {

        message.textContent = "Please select both laptops.";

        results.classList.add("hidden");

        return;

    }

    if (first.id === second.id) {

        message.textContent = "Please select two different laptops.";

        results.classList.add("hidden");

        return;

    }

    // Update table headings

    document.getElementById("heading1").textContent = first.name;

    document.getElementById("heading2").textContent = second.name;

    tableBody.innerHTML = "";

    // Generate comparison rows dynamically

    specifications.forEach(spec => {

        const value1 = first[spec.key];
        const value2 = second[spec.key];

        let display1 = value1;
        let display2 = value2;

        if (spec.currency) {

            display1 = "₹" + value1.toLocaleString("en-IN");
            display2 = "₹" + value2.toLocaleString("en-IN");

        } else {

            display1 = value1 + spec.unit;
            display2 = value2 + spec.unit;

        }

        let class1 = "";
        let class2 = "";

        // Highlight the better numeric specification

        if (
            spec.higherIsBetter !== null &&
            typeof value1 === "number" &&
            typeof value2 === "number" &&
            value1 !== value2
        ) {

            const firstIsBetter = spec.higherIsBetter
                ? value1 > value2
                : value1 < value2;

            class1 = firstIsBetter ? "winner" : "";
            class2 = firstIsBetter ? "" : "winner";

        }

        const row = document.createElement("tr");

        const heading = document.createElement("td");
        heading.textContent = spec.label;

        const cell1 = document.createElement("td");
        cell1.textContent = display1;
        cell1.className = class1;

        const cell2 = document.createElement("td");
        cell2.textContent = display2;
        cell2.className = class2;

        row.appendChild(heading);
        row.appendChild(cell1);
        row.appendChild(cell2);

        tableBody.appendChild(row);

    });

    results.classList.remove("hidden");

    results.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


// BUTTON EVENTS

compareBtn.addEventListener("click", compareLaptops);


// RESET EVERYTHING

resetBtn.addEventListener("click", () => {

    laptop1.value = "";
    laptop2.value = "";

    searchInput.value = "";

    populateDropdowns();

    preview1.textContent = "Select a laptop to view details";
    preview2.textContent = "Select a laptop to view details";

    tableBody.innerHTML = "";

    results.classList.add("hidden");

    message.textContent = "";

});


// INITIALIZE WEBSITE

populateDropdowns();
