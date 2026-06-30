let products = [
  { name: "Laptop", category: "electronics", price: 60000, rating: 4.5 },
  { name: "Phone", category: "electronics", price: 20000, rating: 4.2 },
  { name: "Shoes", category: "fashion", price: 2000, rating: 4.0 },
  { name: "T-Shirt", category: "fashion", price: 800, rating: 3.8 },
  { name: "Headphones", category: "electronics", price: 3000, rating: 4.6 }
];

function render() {
  let filter = document.getElementById("filter").value;
  let sort = document.getElementById("sort").value;

  // FILTER
  let filtered = products.filter(p =>
    filter === "all" ? true : p.category === filter
  );

  // SORT
  if (sort === "low") {
    filtered.sort((a, b) => a.price - b.price);
  } 
  else if (sort === "high") {
    filtered.sort((a, b) => b.price - a.price);
  } 
  else if (sort === "rating") {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  // DISPLAY
  let html = "";

  filtered.forEach(p => {
    html += `
      <div class="product">
        <h3>${p.name}</h3>
        <p>Category: ${p.category}</p>
        <p>Price: Rs.${p.price}</p>
        <p>Rating: ${p.rating}</p>
      </div>
    `;
  });

  document.getElementById("products").innerHTML = html;
}

// initial load
render();