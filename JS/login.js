const accountsURL = "http://localhost:3000/accounts";
const userNameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const loginBtn = document.querySelector(".submit-btn");

loginBtn.addEventListener("click", () => {
  const username = userNameInput.value;
  const password = passwordInput.value;
  
  fetch(accountsURL)
  .then(res => res.json())
  .then(accounts => {
    const account = accounts.find(account => account.username === username && account.password === password);
    if (account) {
      window.location.href = "index.html";
    } else {
      alert("Username or password is incorrect");
    }
  })
});