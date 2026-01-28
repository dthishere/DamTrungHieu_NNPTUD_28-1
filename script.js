const apiUrl = "https://api.escuelajs.co/api/v1/products";

fetch(apiUrl)
    .then(res => res.json())
    .then(data => renderTable(data));

function renderTable(products) {
    const tbody = document.getElementById("product-body");

    products.forEach(p => {
        const tr = document.createElement("tr");

        tr.innerHTML = `
            <td><span class="id-badge">${p.id}</span></td>
            <td>${p.title}</td>
            <td>${p.slug}</td>
            <td class="price">$${p.price}</td>
            <td>${p.description.substring(0, 60)}...</td>
            <td class="category">${p.category.name}</td>
            <td>
                <img src="${p.images[0]}" />
            </td>
        `;

        tbody.appendChild(tr);
    });
}
