// Save form data
if (document.getElementById("registerForm")) {
    document.getElementById("registerForm").addEventListener("submit", function(e) {
        e.preventDefault();

        const user = {
            name: document.getElementById("name").value,
            email: document.getElementById("email").value,
            phone: document.getElementById("phone").value,
            address: document.getElementById("address").value,
        };

        let users = JSON.parse(localStorage.getItem("users")) || [];
        users.push(user);

        localStorage.setItem("users", JSON.stringify(users));

        alert("Registration Successful!");
        document.getElementById("registerForm").reset();
    });
}

// Load table data
if (document.getElementById("userTable")) {
    const tableBody = document.querySelector("#userTable tbody");
    const users = JSON.parse(localStorage.getItem("users")) || [];

    users.forEach(user => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.phone}</td>
            <td>${user.address}</td>
        `;
        tableBody.appendChild(row);
    });
}
