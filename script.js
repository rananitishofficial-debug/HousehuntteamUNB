// ------------- DATASET -------------
const properties = [
  {title:"1BHK Flat",location:"Delhi",price:11000,furnished:true,image:"https://images.pexels.com/photos/271743/pexels-photo-271743.jpeg"},
  {title:"Luxury Studio",location:"Mumbai",price:28000,furnished:true,image:"https://images.pexels.com/photos/1457847/pexels-photo-1457847.jpeg"},
  {title:"Budget PG",location:"Patna",price:5500,furnished:false,image:"https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg"},
  {title:"3BHK Furnished Apartment",location:"Bengaluru",price:26500,furnished:true,image:"https://images.pexels.com/photos/259962/pexels-photo-259962.jpeg"},
  {title:"1RK Room",location:"Noida",price:7200,furnished:false,image:"https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg"},
  {title:"Modern PG",location:"Hyderabad",price:8500,furnished:true,image:"https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg"},
  {title:"2BHK Near Beach",location:"Chennai",price:15500,furnished:true,image:"https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg"},
  {title:"Room for Students",location:"Kolkata",price:6500,furnished:false,image:"https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg"},
  {title:"1BHK Semi Furnished",location:"Pune",price:12000,furnished:false,image:"https://images.pexels.com/photos/675877/pexels-photo-675877.jpeg"},
  {title:"Furnished PG",location:"Ahmedabad",price:9000,furnished:true,image:"https://images.pexels.com/photos/2826787/pexels-photo-2826787.jpeg"},
  {title:"Shared Room",location:"Jaipur",price:6000,furnished:false,image:"https://images.pexels.com/photos/271630/pexels-photo-271630.jpeg"},
  {title:"2BHK Balcony",location:"Surat",price:10500,furnished:true,image:"https://images.pexels.com/photos/3705539/pexels-photo-3705539.jpeg"},
  {title:"Girls Hostel",location:"Lucknow",price:5800,furnished:true,image:"https://images.pexels.com/photos/276651/pexels-photo-276651.jpeg"},
  {title:"Studio",location:"Kanpur",price:5000,furnished:false,image:"https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg"},
  {title:"Fully Furnished PG",location:"Nagpur",price:9500,furnished:true,image:"https://images.pexels.com/photos/1454805/pexels-photo-1454805.jpeg"},
  {title:"3BHK Smart Flat",location:"Indore",price:24000,furnished:true,image:"https://images.pexels.com/photos/37347/office-sitting-room-executive-sitting.jpg"},
  {title:"Co-living PG",location:"Bhopal",price:6200,furnished:true,image:"https://images.pexels.com/photos/271622/pexels-photo-271622.jpeg"},
  {title:"Room Near College",location:"Vadodara",price:5200,furnished:false,image:"https://images.pexels.com/photos/1643384/pexels-photo-1643384.jpeg"},
  {title:"2BHK Near IT Park",location:"Chandigarh",price:19500,furnished:true,image:"https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg"},
  {title:"Furnished Studio",location:"Gurugram",price:23000,furnished:true,image:"https://images.pexels.com/photos/271643/pexels-photo-271643.jpeg"},
  {title:"Pocket Room",location:"Faridabad",price:4800,furnished:false,image:"https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg"},
  {title:"Low Budget Room",location:"Ghaziabad",price:5000,furnished:false,image:"https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg"},
  {title:"Girls PG",location:"Rajkot",price:6900,furnished:true,image:"https://images.pexels.com/photos/276651/pexels-photo-276651.jpeg"},
  {title:"Premium 2BHK",location:"Varanasi",price:13000,furnished:true,image:"https://images.pexels.com/photos/3773574/pexels-photo-3773574.jpeg"},
  {title:"2BHK Family Flat",location:"Srinagar",price:15000,furnished:false,image:"https://images.pexels.com/photos/259962/pexels-photo-259962.jpeg"},
  {title:"Hostel Room",location:"Amritsar",price:4500,furnished:true,image:"https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg"},
  {title:"Modern 2BHK",location:"Coimbatore",price:11000,furnished:true,image:"https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg"},
  {title:"Shared PG",location:"Visakhapatnam",price:5800,furnished:false,image:"https://images.pexels.com/photos/271633/pexels-photo-271633.jpeg"},
  {title:"Flat",location:"Agra",price:7800,furnished:false,image:"https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg"},
  {title:"3BHK Premium",location:"Thane",price:29000,furnished:true,image:"https://images.pexels.com/photos/271743/pexels-photo-271743.jpeg"},
  {title:"Budget Room",location:"Nashik",price:6000,furnished:false,image:"https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg"},
  {title:"Simple Room",location:"Meerut",price:5000,furnished:false,image:"https://images.pexels.com/photos/271630/pexels-photo-271630.jpeg"},
  {title:"Student PG",location:"Jodhpur",price:5500,furnished:true,image:"https://images.pexels.com/photos/2826787/pexels-photo-2826787.jpeg"},
  {title:"Family Flat",location:"Gaya",price:6800,furnished:false,image:"https://images.pexels.com/photos/271630/pexels-photo-271630.jpeg"},
  {title:"Furnished PG",location:"Ranchi",price:7800,furnished:true,image:"https://images.pexels.com/photos/271622/pexels-photo-271622.jpeg"},
  {title:"2BHK",location:"Dehradun",price:11000,furnished:true,image:"https://images.pexels.com/photos/1454805/pexels-photo-1454805.jpeg"},
  {title:"Single Room",location:"Udaipur",price:6500,furnished:false,image:"https://images.pexels.com/photos/1643384/pexels-photo-1643384.jpeg"},
  {title:"PG",location:"Kochi",price:13000,furnished:true,image:"https://images.pexels.com/photos/2754847/pexels-photo-2754847.jpeg"},
  {title:"Shared room",location:"Guwahati",price:5600,furnished:false,image:"https://images.pexels.com/photos/276651/pexels-photo-276651.jpeg"},
  {title:"1BHK",location:"Itanagar",price:7000,furnished:false,image:"https://images.pexels.com/photos/3773574/pexels-photo-3773574.jpeg"},
  {title:"Room",location:"Port Blair",price:8500,furnished:true,image:"https://images.pexels.com/photos/675877/pexels-photo-675877.jpeg"},
  {title:"Flat",location:"Leh",price:12500,furnished:true,image:"https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg"},
  {title:"PG for Boys",location:"Shillong",price:6000,furnished:true,image:"https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg"},
  {title:"Premium PG",location:"Tirupati",price:8500,furnished:true,image:"https://images.pexels.com/photos/271643/pexels-photo-271643.jpeg"}
];

// ---------- MAIN LOGIC (safe) ----------
document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("search-input");
  const furnishedFilter = document.getElementById("furnished-filter");
  const priceFilter = document.getElementById("price-filter");
  const cardGrid = document.getElementById("card-grid");
  const infoText = document.getElementById("info-text");

  if (!searchInput || !furnishedFilter || !priceFilter || !cardGrid || !infoText) {
    console.error("Some DOM elements not found. Check IDs in index.html.");
    return;
  }

  function formatPrice(price) {
    return "₹" + price.toLocaleString("en-IN");
  }

  function renderCards(list) {
    cardGrid.innerHTML = "";
    infoText.textContent = `${list.length} result(s)`;

    list.forEach(p => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <img src="${p.image}" alt="Property image">
        <h2 class="card-title">${p.title}</h2>
        <p class="card-location">📍 ${p.location}</p>
        <p class="card-price">💰 ${formatPrice(p.price)}</p>
        <p class="card-furnished">🛋️ ${p.furnished ? "Furnished" : "Unfurnished"}</p>
      `;
      cardGrid.appendChild(card);
    });
  }

  function applyFilters() {
    let list = [...properties];
    const term = searchInput.value.toLowerCase().trim();
    const furnishedValue = furnishedFilter.value;
    const priceValue = priceFilter.value;

    if (term) {
      list = list.filter(p =>
        p.title.toLowerCase().includes(term) ||
        p.location.toLowerCase().includes(term)
      );
    }

    if (furnishedValue !== "all") {
      const shouldBeFurnished = furnishedValue === "yes";
      list = list.filter(p => p.furnished === shouldBeFurnished);
    }

    if (priceValue !== "all") {
      const limit = parseInt(priceValue, 10);
      list = list.filter(p => p.price <= limit);
    }

    renderCards(list);
  }

  searchInput.addEventListener("input", applyFilters);
  furnishedFilter.addEventListener("change", applyFilters);
  priceFilter.addEventListener("change", applyFilters);

  // Initial render
  applyFilters();
});