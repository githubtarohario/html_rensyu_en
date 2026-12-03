(function () {
  const loginScreen = document.getElementById("login-screen");
  const loginForm = document.getElementById("admin-login-form");
  const idInput = document.getElementById("admin-id-input");
  const passwordInput = document.getElementById("admin-password-input");
  const loginError = document.getElementById("admin-error");

  const adminPage = document.getElementById("admin-page");
  const leaderboardList = document.getElementById("admin-leaderboard-list");
  const logoutBtn = document.getElementById("admin-logout-btn");

  // ログイン中の管理者ID・パスワードはページ内のみで保持し、
  // localStorageなどへは保存しない（タブを閉じれば消える）。
  let adminId = null;
  let adminPassword = null;

  function showLoginError(message) {
    loginError.textContent = message;
    loginError.classList.remove("hidden");
  }

  function hideLoginError() {
    loginError.textContent = "";
    loginError.classList.add("hidden");
  }

  function showLoggedInView() {
    loginScreen.classList.add("hidden");
    adminPage.classList.remove("hidden");
  }

  function showLoggedOutView() {
    adminId = null;
    adminPassword = null;
    adminPage.classList.add("hidden");
    loginScreen.classList.remove("hidden");
    idInput.value = "";
    passwordInput.value = "";
    hideLoginError();
    leaderboardList.innerHTML = "";
  }

  function renderLeaderboard(board) {
    leaderboardList.innerHTML = "";
    board.forEach((entry) => {
      const li = document.createElement("li");
      li.className = "leaderboard-item";

      const nameEl = document.createElement("span");
      nameEl.className = "leaderboard-name";
      nameEl.appendChild(document.createTextNode(entry.name ?? entry.nickname));

      const scoreEl = document.createElement("span");
      scoreEl.className = "leaderboard-score";
      scoreEl.appendChild(document.createTextNode(String(entry.score)));

      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "btn-danger";
      deleteBtn.textContent = "Delete";
      deleteBtn.addEventListener("click", () => deleteEntry(entry));

      li.appendChild(nameEl);
      li.appendChild(scoreEl);
      li.appendChild(deleteBtn);
      leaderboardList.appendChild(li);
    });
  }

  async function deleteEntry(entry) {
    const label = entry.name ?? entry.nickname;
    if (!window.confirm("Delete all data for " + label + " (ID: " + entry.nickname + ")? This cannot be undone.")) {
      return;
    }

    let res;
    try {
      res = await fetch("/api/admin-delete-user", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: adminId, password: adminPassword, targetId: entry.nickname }),
      });
    } catch (err) {
      window.alert("A network error occurred.");
      return;
    }

    if (res.status === 401) {
      window.alert("Your session has expired. Please log in again.");
      showLoggedOutView();
      return;
    }

    if (!res.ok) {
      window.alert("Failed to delete.");
      return;
    }

    const board = await res.json();
    renderLeaderboard(board);
  }

  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    hideLoginError();

    const id = idInput.value;
    const password = passwordInput.value;

    let res;
    try {
      res = await fetch("/api/admin-leaderboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, password }),
      });
    } catch (err) {
      showLoginError("A network error occurred.");
      return;
    }

    if (res.status === 401) {
      showLoginError("Incorrect ID or password.");
      return;
    }

    if (!res.ok) {
      showLoginError("An error occurred.");
      return;
    }

    adminId = id;
    adminPassword = password;
    const board = await res.json();
    showLoggedInView();
    renderLeaderboard(board);
  });

  logoutBtn.addEventListener("click", showLoggedOutView);
})();
