 <script>
    function login() {
      let user = document.getElementById("username").value;
      let pass = document.getElementById("password").value;
      let error = document.getElementById("errorMsg");

      if (user === "" || pass === "") {
        error.textContent = "⚠️ Username and Password cannot be empty";
      } else if (pass.length < 6) {
        error.textContent = "⚠️ Password must be at least 6 characters";
      } else if (user === "admin" && pass === "123456") {
        alert("✅ Login Successful!");
        // Redirect to another page
        window.location.href = "welcome.html";
      } else {
        error.textContent = "❌ Invalid Username or Password";
      }
    }
  </script>
</body>
</html>
