const laptops = [
  { id: 1, name: "Dell Inspiron 15", brand: "Dell", cpu: "Intel Core i5-1335U", ram: 8, storage: 512, display: "15.6 inch FHD", battery: 8, gpu: "Intel Iris Xe", weight: 1.65, price: 55000 },
  { id: 2, name: "HP Pavilion 15", brand: "HP", cpu: "Intel Core i7-1355U", ram: 16, storage: 512, display: "15.6 inch FHD", battery: 9, gpu: "Intel Iris Xe", weight: 1.75, price: 72000 },
  { id: 3, name: "Lenovo IdeaPad Slim 5", brand: "Lenovo", cpu: "AMD Ryzen 7 7730U", ram: 16, storage: 1024, display: "14 inch WUXGA", battery: 10, gpu: "AMD Radeon Graphics", weight: 1.46, price: 68000 },
  { id: 4, name: "ASUS Vivobook 16", brand: "ASUS", cpu: "Intel Core i5-13420H", ram: 16, storage: 512, display: "16 inch WUXGA", battery: 8, gpu: "Intel UHD Graphics", weight: 1.88, price: 62000 },
  { id: 5, name: "Acer Aspire 7", brand: "Acer", cpu: "AMD Ryzen 5 5500U", ram: 8, storage: 512, display: "15.6 inch FHD", battery: 7, gpu: "NVIDIA GTX 1650", weight: 2.1, price: 49000 },
  { id: 6, name: "Apple MacBook Air M2", brand: "Apple", cpu: "Apple M2", ram: 8, storage: 256, display: "13.6 inch Retina", battery: 18, gpu: "Integrated 8-core GPU", weight: 1.24, price: 85000 }
];

const specs = [
  ["Brand", "brand", ""], ["Processor", "cpu", ""], ["RAM", "ram", " GB", true],
  ["Storage", "storage", " GB", true], ["Display", "display", ""], ["Battery Life", "battery", " hrs", true],
  ["Graphics", "gpu", ""], ["Weight", "weight", " kg", false], ["Price", "price", "", false]
];

const $ = id => document.getElementById(id);
const findLaptop = id => laptops.find(l => l.id == id);

function loadDropdowns(query = "") {
  const list = laptops.filter(l => (l.name + l.brand).toLowerCase().includes(query.toLowerCase()));
  [$("l1"), $("l2")].forEach(select => {
    const prev = select.value;
    select.innerHTML = '<option value="">Choose a laptop</option>' +
      list.map(l => `<option value="${l.id}">${l.name}</option>`).join("");
    if (list.some(l => l.id == prev)) select.value = prev;
  });
}

function showPreview(selectId, boxId) {
  const l = findLaptop($(selectId).value);
  $(boxId).innerHTML = l
    ? `<b>${l.name}</b><br>CPU: ${l.cpu}<br>RAM: ${l.ram} GB | ₹${l.price.toLocaleString("en-IN")}`
    : "Select a laptop";
  $("results").classList.add("hidden");
  $("msg").textContent = "";
}

function compare() {
  const a = findLaptop($("l1").value), b = findLaptop($("l2").value);
  if (!a || !b) return ($("msg").textContent = "Please select both laptops.");
  if (a.id === b.id) return ($("msg").textContent = "Please select two different laptops.");

  $("msg").textContent = "";
  $("h1").textContent = a.name;
  $("h2").textContent = b.name;
  $("tbody").innerHTML = specs.map(([label, key, unit, high]) => {
    const v1 = a[key], v2 = b[key];
    const fmt = v => key === "price" ? "₹" + v.toLocaleString("en-IN") : v + unit;
    const win1 = high !== undefined && v1 !== v2 && (high ? v1 > v2 : v1 < v2);
    const win2 = high !== undefined && v1 !== v2 && !win1;
    return `<tr><td><b>${label}</b></td><td class="${win1 ? "winner" : ""}">${fmt(v1)}</td><td class="${win2 ? "winner" : ""}">${fmt(v2)}</td></tr>`;
  }).join("");
  $("results").classList.remove("hidden");
  $("results").scrollIntoView({ behavior: "smooth" });
}

$("l1").onchange = () => showPreview("l1", "p1");
$("l2").onchange = () => showPreview("l2", "p2");
$("search").oninput = e => { loadDropdowns(e.target.value); showPreview("l1", "p1"); showPreview("l2", "p2"); };
$("compareBtn").onclick = compare;
$("resetBtn").onclick = () => { $("search").value = ""; $("l1").value = $("l2").value = ""; loadDropdowns(); showPreview("l1", "p1"); showPreview("l2", "p2"); };

loadDropdowns();