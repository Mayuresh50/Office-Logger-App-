let workSeconds = 0;
let inactiveSeconds = 0;
let timer, clockTimer;
let lastActivity = Date.now();

const INACTIVITY_LIMIT = 15 * 60 * 1000;

function getEmployees() {
  return JSON.parse(localStorage.getItem("employees")) || {};
}

function saveEmployees(data) {
  localStorage.setItem("employees", JSON.stringify(data));
}

/* 🔐 AUTH HANDLER */
function handleAuth() {
  const name = employeeName.value.trim();
  const pass = password.value;
  const confirm = confirmPassword.value;
  const employees = getEmployees();

  if (!name) return showMsg("Enter employee name");

  // New user
  if (!employees[name]) {
    password.classList.remove("hidden");
    confirmPassword.classList.remove("hidden");

    if (!pass || !confirm) {
      return showMsg("Create a password");
    }

    if (pass !== confirm) {
      return showMsg("Passwords do not match");
    }

    employees[name] = {
      password: btoa(pass), // basic encoding
      logs: [],
    };

    saveEmployees(employees);
    startSession(name);
  }

  // Existing user
  else {
    password.classList.remove("hidden");

    if (!pass) return showMsg("Enter password");

    if (employees[name].password !== btoa(pass)) {
      return showMsg("Incorrect password");
    }

    startSession(name);
  }
}

function showMsg(msg) {
  authMsg.textContent = msg;
}

/* 🚀 START SESSION */
function startSession(name) {
  loginSection.classList.add("hidden");
  dashboard.classList.remove("hidden");

  user.textContent = name;
  startTime.textContent = new Date().toLocaleTimeString();

  showClock();
  timer = setInterval(trackTime, 1000);

  document.addEventListener("mousemove", activity);
  document.addEventListener("keydown", activity);
}

function trackTime() {
  const now = Date.now();

  if (now - lastActivity > INACTIVITY_LIMIT) {
    status.textContent = "Inactive";
    status.className = "inactive";
    inactiveSeconds++;
  } else {
    status.textContent = "Active";
    status.className = "active";
    workSeconds++;
  }

  workTime.textContent = format(workSeconds);
  inactiveTime.textContent = format(inactiveSeconds);
}

function activity() {
  lastActivity = Date.now();
}

function showClock() {
  clockTimer = setInterval(() => {
    clock.textContent = new Date().toLocaleTimeString();
  }, 1000);
}

/* 🚪 LOGOUT */
function logout() {
  clearInterval(timer);
  clearInterval(clockTimer);

  const name = user.textContent;
  const employees = getEmployees();

  employees[name].logs.push({
    date: new Date().toLocaleDateString(),
    login: startTime.textContent,
    worked: format(workSeconds),
    inactive: format(inactiveSeconds),
  });

  saveEmployees(employees);
  alert("Session saved successfully");
  location.reload();
}

function format(sec) {
  const h = String(Math.floor(sec / 3600)).padStart(2, "0");
  const m = String(Math.floor((sec % 3600) / 60)).padStart(2, "0");
  const s = String(sec % 60).padStart(2, "0");
  return `${h}:${m}:${s}`;
}
