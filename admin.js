  if (localStorage.getItem("isLoggedIn") !== "true") {
      window.location.href = "login.html";
    }

    const userTable = document.querySelector("#userTable tbody");
    const addBtn = document.getElementById("addBtn");
    const logoutBtn = document.getElementById("logoutBtn");

    let users = JSON.parse(localStorage.getItem("users")) || [];

    function renderTable() {
      userTable.innerHTML = "";
      users.forEach((user, index) => {
        const row = document.createElement("tr");
        row.innerHTML = `
          <td contenteditable="true">${user.name}</td>
          <td contenteditable="true">${user.email}</td>
          <td contenteditable="true">${user.role}</td>
          <td>
            <button class="action-btn save" onclick="saveUser(${index})">💾</button>
            <button class="action-btn delete" onclick="deleteUser(${index})">🗑️</button>
          </td>
        `;
        userTable.appendChild(row);
      });
    }

    function saveUser(index) {
      const row = userTable.rows[index];
      users[index] = {
        name: row.cells[0].textContent,
        email: row.cells[1].textContent,
        role: row.cells[2].textContent
      };
      localStorage.setItem("users", JSON.stringify(users));
      alert("💖 Đã lưu thay đổi!");
    }

    function deleteUser(index) {
      if (confirm("Bạn có chắc muốn xóa người dùng này?")) {
        users.splice(index, 1);
        localStorage.setItem("users", JSON.stringify(users));
        renderTable();
      }
    }

    addBtn.addEventListener("click", () => {
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const role = document.getElementById("role").value.trim();

      if (name && email && role) {
        users.push({ name, email, role });
        localStorage.setItem("users", JSON.stringify(users));
        renderTable();
        document.getElementById("name").value = "";
        document.getElementById("email").value = "";
        document.getElementById("role").value = "";
      } else {
        alert("⚠️ Vui lòng nhập đầy đủ thông tin!");
      }
    });

    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("isLoggedIn");
      window.location.href = "login.html";
    });

    renderTable();  