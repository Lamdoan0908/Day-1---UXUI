document.getElementById("loginBtn").addEventListener("click", () => {
      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value.trim();

      if (email === "admin@example.com" && password === "123456") {
        localStorage.setItem("isLoggedIn", "true");
        window.location.href = "admin.html";
      } else {
        document.getElementById("error").textContent = "Sai email hoặc mật khẩu!";
      }
    });