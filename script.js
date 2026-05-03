const usersKey = "fun-bucks-users";
const sessionKey = "fun-bucks-session";
const storeKey = "fun-bucks-store-items";
const todoKey = "fun-bucks-todo-items";
const usersResetKey = "fun-bucks-users-reset-v1";
const themeKey = "bytecoin-theme";
const adminCredentialsKey = "bytecoin-admin-credentials";
const startingBalance = 0;
const themes = ["light", "dark", "sunset"];
const defaultAdminUsername = "d";
const defaultAdminNickname = "Admin";
const defaultAdminPassword = "12345678910";
const defaultAdminAnimal = "Giraffe";
const balanceEl = document.querySelector("#balance");
const homeScreen = document.querySelector("#homeScreen");
const walletScreen = document.querySelector("#walletScreen");
const headerWallet = document.querySelector("#headerWallet");
const dashboard = document.querySelector("#dashboard");
const currentUserEl = document.querySelector("#currentUser");
const currentRoleEl = document.querySelector("#currentRole");
const headerGreetingEl = document.querySelector("#headerGreeting");
const dashboardBalanceEl = document.querySelector("#dashboardBalance");
const balanceNoteEl = document.querySelector("#balanceNote");
const toast = document.querySelector("#toast");
const userPanel = document.querySelector("#userPanel");
const adminPanel = document.querySelector("#adminPanel");
const createPanel = document.querySelector("#createPanel");
const settingsPanel = document.querySelector("#settingsPanel");
const loginForm = document.querySelector("#loginForm");
const adminLoginForm = document.querySelector("#adminLoginForm");
const userForgotToggle = document.querySelector("#userForgotToggle");
const adminForgotToggle = document.querySelector("#adminForgotToggle");
const userForgotForm = document.querySelector("#userForgotForm");
const adminForgotForm = document.querySelector("#adminForgotForm");
const createForm = document.querySelector("#createForm");
const accountList = document.querySelector("#accountList");
const topSwitch = document.querySelector("#topSwitch");
const adminTopSwitch = document.querySelector("#adminTopSwitch");
const walletTab = document.querySelector("#walletTab");
const storeTab = document.querySelector("#storeTab");
const todoTab = document.querySelector("#todoTab");
const historyTab = document.querySelector("#historyTab");
const userSettingsTab = document.querySelector("#userSettingsTab");
const adminWalletButton = document.querySelector("#adminWalletButton");
const adminShopButton = document.querySelector("#adminShopButton");
const adminTodoListButton = document.querySelector("#adminTodoListButton");
const adminStoreButton = document.querySelector("#adminStoreButton");
const adminTodoButton = document.querySelector("#adminTodoButton");
const adminSettingsButton = document.querySelector("#adminSettingsButton");
const adminUserHistoryButton = document.querySelector("#adminUserHistoryButton");
const walletPanel = document.querySelector("#walletPanel");
const storePanel = document.querySelector("#storePanel");
const todoPanel = document.querySelector("#todoPanel");
const historyPanel = document.querySelector("#historyPanel");
const userSettingsView = document.querySelector("#userSettingsView");
const storeList = document.querySelector("#storeList");
const todoList = document.querySelector("#todoList");
const historyList = document.querySelector("#historyList");
const adminStorePanel = document.querySelector("#adminStorePanel");
const adminTodoPanel = document.querySelector("#adminTodoPanel");
const adminSettingsPanel = document.querySelector("#adminSettingsPanel");
const adminUserHistoryPanel = document.querySelector("#adminUserHistoryPanel");
const adminUserHistoryList = document.querySelector("#adminUserHistoryList");
const adminUserHistoryDetail = document.querySelector("#adminUserHistoryDetail");
const storeForm = document.querySelector("#storeForm");
const todoForm = document.querySelector("#todoForm");
const todoResetToggle = document.querySelector("#todoResetToggle");
const userSettingsForm = document.querySelector("#userSettingsForm");
const adminSettingsForm = document.querySelector("#adminSettingsForm");
const themeToggleButton = document.querySelector("#themeToggleButton");
const giftDock = document.querySelector("#giftDock");
const giftToggleButton = document.querySelector("#giftToggleButton");
const giftForm = document.querySelector("#giftForm");

let currentTopView = "wallet";
let currentAdminView = "wallet";
let selectedAdminHistoryUser = "";
let isGiftOpen = false;
const todoResetModes = ["once-ever", "one-hour", "one-day", "one-week", "one-month", "infinity"];
let currentTodoResetMode = "once-ever";

document.querySelectorAll(".mode-button").forEach((button) => {
  button.addEventListener("click", () => handleMode(button.dataset.mode));
});

loginForm.addEventListener("submit", handleLogin);
adminLoginForm.addEventListener("submit", handleAdminLogin);
userForgotToggle.addEventListener("click", () => toggleForgotForm("user"));
adminForgotToggle.addEventListener("click", () => toggleForgotForm("admin"));
userForgotForm.addEventListener("submit", (event) => handleForgotPassword(event, "user"));
adminForgotForm.addEventListener("submit", (event) => handleForgotPassword(event, "admin"));
createForm.addEventListener("submit", handleCreateAccount);
storeForm.addEventListener("submit", handleAddStoreItem);
todoForm.addEventListener("submit", handleAddTodoItem);
todoResetToggle.addEventListener("click", toggleTodoResetMode);
document.querySelector("#logoutButton").addEventListener("click", logout);
walletTab.addEventListener("click", () => setTopView("wallet"));
storeTab.addEventListener("click", () => setTopView("store"));
todoTab.addEventListener("click", () => setTopView("todo"));
historyTab.addEventListener("click", () => setTopView("history"));
userSettingsTab.addEventListener("click", () => setTopView("settings"));
adminWalletButton.addEventListener("click", () => setAdminView("wallet"));
adminShopButton.addEventListener("click", () => setAdminView("shop"));
adminTodoListButton.addEventListener("click", () => setAdminView("todo-list"));
adminStoreButton.addEventListener("click", () => setAdminView("store"));
adminTodoButton.addEventListener("click", () => setAdminView("todo"));
adminSettingsButton.addEventListener("click", () => setAdminView("settings"));
adminUserHistoryButton.addEventListener("click", () => setAdminView("user-history"));
themeToggleButton.addEventListener("click", toggleTheme);
userSettingsForm.addEventListener("submit", handleUserSettingsSave);
adminSettingsForm.addEventListener("submit", handleAdminSettingsSave);
giftToggleButton.addEventListener("click", toggleGiftDock);
giftForm.addEventListener("submit", handleGiftTransfer);

clearAllUsersOnce();
applyTheme(loadTheme());
updateTodoResetToggle();
render();

function handleMode(mode) {
  userPanel.hidden = mode !== "user";
  adminPanel.hidden = mode !== "admin";
  createPanel.hidden = mode !== "create";
  settingsPanel.hidden = mode !== "settings";
  userForgotForm.hidden = true;
  adminForgotForm.hidden = true;
  userForgotForm.reset();
  adminForgotForm.reset();

  if (mode === "settings") {
    renderAccountList();
  }
}

function setTheme(theme) {
  const nextTheme = themes.includes(theme) ? theme : themes[0];
  applyTheme(nextTheme);
  localStorage.setItem(themeKey, nextTheme);
}

function toggleTheme() {
  const currentTheme = loadTheme();
  const currentIndex = themes.indexOf(currentTheme);
  const nextTheme = themes[(currentIndex + 1) % themes.length];
  setTheme(nextTheme);
}

function applyTheme(theme) {
  const nextTheme = themes.includes(theme) ? theme : themes[0];
  document.body.dataset.theme = nextTheme;
  themeToggleButton.textContent = formatThemeLabel(nextTheme);
  themeToggleButton.classList.toggle("active", nextTheme !== "light");
}

function loadTheme() {
  const savedTheme = localStorage.getItem(themeKey);
  if (savedTheme === "ice" || savedTheme === "frost" || savedTheme === "retro") {
    return "light";
  }
  return themes.includes(savedTheme) ? savedTheme : themes[0];
}

function formatThemeLabel(theme) {
  if (theme === "sunset") {
    return "Sunset";
  }

  return theme.charAt(0).toUpperCase() + theme.slice(1);
}

function handleLogin(event) {
  event.preventDefault();

  const formData = new FormData(loginForm);
  const username = normalizeName(formData.get("username"));
  const password = String(formData.get("password") || "");
  const users = loadUsers();
  const account = users[username];

  if (!username || !password) {
    showToast("Enter a username and password.");
    return;
  }

  if (!account || account.password !== password) {
    showToast("Wrong username or password.");
    return;
  }

  if (account.role === "admin") {
    showToast("Use the Admin button to log in to admin accounts.");
    return;
  }

  saveSession({ role: "user", username });
  currentTopView = "wallet";
  loginForm.reset();
  render();
  showToast(`Logged in as ${username}.`);
}

function handleAdminLogin(event) {
  event.preventDefault();

  const formData = new FormData(adminLoginForm);
  const username = normalizeName(formData.get("username"));
  const password = String(formData.get("password") || "");
  const adminCredentials = loadAdminCredentials();

  if (!username || !password) {
    showToast("Enter the admin username and password.");
    return;
  }

  if (adminCredentials.username !== username || adminCredentials.password !== password) {
    showToast("Wrong admin username or password.");
    return;
  }

  currentAdminView = "wallet";
  saveSession({ role: "admin", username: adminCredentials.username });
  adminLoginForm.reset();
  render();
  showToast(`Logged in as admin ${adminCredentials.username}.`);
}

function handleCreateAccount(event) {
  event.preventDefault();

  const formData = new FormData(createForm);
  const nickname = normalizeName(formData.get("nickname"));
  const recoveryAnimal = normalizeName(formData.get("animal"));
  const username = normalizeName(formData.get("username"));
  const password = String(formData.get("password") || "");
  const users = loadUsers();

  if (!nickname || !recoveryAnimal || !username || !password) {
    showToast("Make a nick name, animal, username, and password.");
    return;
  }

  if (password.length < 8 || password.length > 20) {
    showToast("Password must be 8 to 20 characters.");
    return;
  }

  if (users[username]) {
    showToast("That username already exists.");
    return;
  }

  users[username] = {
    role: "user",
    nickname,
    recoveryAnimal,
    password,
    balance: startingBalance,
    completedTodoIds: [],
    history: []
  };

  saveUsers(users);
  saveSession({ role: "user", username });
  currentTopView = "wallet";
  createForm.reset();
  render();
  showToast(`User account created for ${username}.`);
}

function handleUserSettingsSave(event) {
  event.preventDefault();

  const session = loadSession();
  if (!session || session.role !== "user") {
    showToast("User account only.");
    return;
  }

  const formData = new FormData(userSettingsForm);
  const nickname = normalizeName(formData.get("nickname"));
  const nextUsername = normalizeName(formData.get("username"));
  const animal = normalizeName(formData.get("animal"));
  const currentPassword = String(formData.get("currentPassword") || "");
  const newPassword = String(formData.get("newPassword") || "");
  const users = loadUsers();
  const account = users[session.username];

  if (!account) {
    logout();
    return;
  }

  if (!nickname || !nextUsername || !animal || !currentPassword) {
    showToast("Fill out all settings and your current password.");
    return;
  }

  if (account.password !== currentPassword) {
    showToast("Wrong current password.");
    return;
  }

  if (nextUsername !== session.username && users[nextUsername]) {
    showToast("That username already exists.");
    return;
  }

  if (newPassword && (newPassword.length < 8 || newPassword.length > 20)) {
    showToast("Password must be 8 to 20 characters.");
    return;
  }

  const updatedAccount = {
    ...account,
    nickname,
    recoveryAnimal: animal,
    password: newPassword || account.password
  };

  if (nextUsername !== session.username) {
    delete users[session.username];
  }

  users[nextUsername] = updatedAccount;
  saveUsers(users);
  saveSession({ role: "user", username: nextUsername });
  populateUserSettings(updatedAccount, nextUsername);
  render();
  showToast("User settings saved.");
}

function handleAdminSettingsSave(event) {
  event.preventDefault();

  const formData = new FormData(adminSettingsForm);
  const username = normalizeName(formData.get("username"));
  const nickname = normalizeName(formData.get("nickname"));
  const animal = normalizeName(formData.get("animal"));
  const currentPassword = String(formData.get("currentPassword") || "");
  const newPassword = String(formData.get("newPassword") || "");
  const adminCredentials = loadAdminCredentials();

  if (!username || !nickname || !animal || !currentPassword) {
    showToast("Fill out all settings and the current password.");
    return;
  }

  if (adminCredentials.password !== currentPassword) {
    showToast("Wrong current password.");
    return;
  }

  if (newPassword && (newPassword.length < 8 || newPassword.length > 20)) {
    showToast("Password must be 8 to 20 characters.");
    return;
  }

  adminCredentials.username = username;
  adminCredentials.nickname = nickname;
  adminCredentials.recoveryAnimal = animal;
  adminCredentials.password = newPassword || adminCredentials.password;
  saveAdminCredentials(adminCredentials);
  saveSession({ role: "admin", username: adminCredentials.username });
  populateAdminSettings(adminCredentials);
  render();
  showToast("Admin settings saved.");
}

function toggleForgotForm(role) {
  const isUser = role === "user";
  const targetForm = isUser ? userForgotForm : adminForgotForm;
  const otherForm = isUser ? adminForgotForm : userForgotForm;

  otherForm.hidden = true;
  otherForm.reset();
  targetForm.hidden = !targetForm.hidden;

  if (targetForm.hidden) {
    targetForm.reset();
  }
}

function handleForgotPassword(event, role) {
  event.preventDefault();

  const form = event.currentTarget;
  const formData = new FormData(form);
  const animal = normalizeName(formData.get("animal"));
  const newPassword = String(formData.get("newPassword") || "");
  const users = loadUsers();
  const adminCredentials = role === "admin" ? loadAdminCredentials() : null;
  const username = role === "admin" ? defaultAdminUsername : normalizeName(formData.get("username"));
  const account = role === "admin" ? adminCredentials : users[username];

  if ((!username && role !== "admin") || !animal || !newPassword) {
    showToast(role === "admin" ? "Fill out animal and new password." : "Fill out username, animal, and new password.");
    return;
  }

  if (newPassword.length < 8 || newPassword.length > 20) {
    showToast("Password must be 8 to 20 characters.");
    return;
  }

  if (!account || account.role !== role) {
    showToast("We could not verify that account.");
    return;
  }

  if (normalizeName(account.recoveryAnimal).toLowerCase() !== animal.toLowerCase()) {
    showToast("Animal does not match.");
    return;
  }

  account.password = newPassword;
  if (role === "admin") {
    saveAdminCredentials(account);
  } else {
    saveUsers(users);
  }
  form.reset();
  form.hidden = true;
  showToast(`${role === "admin" ? "Admin" : "User"} password reset.`);
}

function handleAddStoreItem(event) {
  event.preventDefault();

  if (!isAdminSession()) {
    showToast("Admin only.");
    return;
  }

  const formData = new FormData(storeForm);
  const name = normalizeName(formData.get("itemName"));
  const price = Number(formData.get("price"));

  if (!name || !Number.isFinite(price) || price <= 0) {
    showToast("Enter a store name and price.");
    return;
  }

  const items = loadStoreItems();
  items.push({
    id: buildId("store"),
    name,
    price
  });

  saveStoreItems(items);
  storeForm.reset();
  render();
  showToast(`${name} added to store.`);
}

function handleAddTodoItem(event) {
  event.preventDefault();

  if (!isAdminSession()) {
    showToast("Admin only.");
    return;
  }

  const formData = new FormData(todoForm);
  const name = normalizeName(formData.get("itemName"));
  const reward = Number(formData.get("reward"));

  if (!name || !Number.isFinite(reward) || reward <= 0) {
    showToast("Enter a to do name and reward.");
    return;
  }

  const items = loadTodoItems();
  items.push({
    id: buildId("todo"),
    name,
    reward,
    resetMode: currentTodoResetMode
  });

  saveTodoItems(items);
  todoForm.reset();
  currentTodoResetMode = "once-ever";
  updateTodoResetToggle();
  render();
  showToast(`${name} added to to do.`);
}

function toggleTodoResetMode() {
  const currentIndex = todoResetModes.indexOf(currentTodoResetMode);
  const nextIndex = (currentIndex + 1) % todoResetModes.length;
  currentTodoResetMode = todoResetModes[nextIndex];
  updateTodoResetToggle();
}

function updateTodoResetToggle() {
  todoResetToggle.textContent = formatTodoResetMode(currentTodoResetMode);
}

function logout() {
  localStorage.removeItem(sessionKey);
  currentTopView = "wallet";
  render();
  showToast("Logged out.");
}

function buyStoreItem(itemId) {
  const session = loadSession();

  if (!session || session.role !== "user") {
    showToast("User account only.");
    return;
  }

  const users = loadUsers();
  const account = users[session.username];
  const item = loadStoreItems().find((entry) => entry.id === itemId);

  if (!account || !item) {
    render();
    return;
  }

  if (account.balance < item.price) {
    showToast(`You need ${item.price - account.balance} more ByteCoin.`);
    return;
  }

  account.balance -= item.price;
  addHistoryEntry(account, {
    title: `Got ${item.name}`,
    detail: `Spent ${item.price} ByteCoin`
  });
  saveUsers(users);
  render();
  showToast(`Bought ${item.name}.`);
}

function completeTodoItem(itemId) {
  const session = loadSession();

  if (!session || session.role !== "user") {
    showToast("User account only.");
    return;
  }

  const users = loadUsers();
  const account = users[session.username];
  const item = loadTodoItems().find((entry) => entry.id === itemId);

  if (!account || !item) {
    render();
    return;
  }

  const todoState = getTodoState(account, item);

  if (!todoState.available) {
    showToast(todoState.message || "That to do is not ready yet.");
    return;
  }

  if (!account.todoProgress || typeof account.todoProgress !== "object") {
    account.todoProgress = {};
  }

  account.todoProgress[itemId] = {
    completedAt: new Date().toISOString()
  };

  if (!Array.isArray(account.completedTodoIds)) {
    account.completedTodoIds = [];
  }

  if (item.resetMode === "once-ever" && !account.completedTodoIds.includes(itemId)) {
    account.completedTodoIds.push(itemId);
  }

  account.balance += item.reward;
  addHistoryEntry(account, {
    title: `Got ${item.reward} ByteCoin`,
    detail: `Completed ${item.name}`
  });
  saveUsers(users);
  render();
  showToast(`${item.reward} ByteCoin earned from ${item.name}.`);
}

function deleteStoreItem(itemId) {
  if (!isAdminSession()) {
    showToast("Admin only.");
    return;
  }

  const items = loadStoreItems().filter((entry) => entry.id !== itemId);
  saveStoreItems(items);
  render();
  showToast("Store item deleted.");
}

function deleteTodoItem(itemId) {
  if (!isAdminSession()) {
    showToast("Admin only.");
    return;
  }

  const items = loadTodoItems().filter((entry) => entry.id !== itemId);
  saveTodoItems(items);
  clearTodoFromUsers(itemId);
  render();
  showToast("To do item deleted.");
}

function deleteUserAccount(username, password) {
  const users = loadUsers();
  const account = users[username];

  if (!account) {
    renderAccountList();
    return;
  }

  if (account.password !== password) {
    showToast("Wrong password.");
    return;
  }

  delete users[username];
  saveUsers(users);

  const session = loadSession();
  if (session && session.username === username) {
    localStorage.removeItem(sessionKey);
  }

  renderAccountList();
  showToast(`${username} deleted.`);
}

function toggleGiftDock() {
  isGiftOpen = !isGiftOpen;
  applyGiftDock();
}

function applyGiftDock() {
  giftForm.hidden = !isGiftOpen;
  giftToggleButton.classList.toggle("active", isGiftOpen);
  giftToggleButton.textContent = isGiftOpen ? "Close" : "Give ByteCoin";

  if (!isGiftOpen) {
    giftForm.reset();
  }
}

function handleGiftTransfer(event) {
  event.preventDefault();

  const session = loadSession();
  if (!session) {
    showToast("Sign in first.");
    return;
  }

  const formData = new FormData(giftForm);
  const nickname = normalizeName(formData.get("nickname"));
  const amount = Number(formData.get("amount"));

  if (!nickname || !Number.isFinite(amount) || amount <= 0) {
    showToast("Enter a nick name and amount.");
    return;
  }

  const users = loadUsers();
  const adminCredentials = loadAdminCredentials();
  const matches = findAccountsByNickname(nickname, users, adminCredentials);

  if (!matches.length) {
    showToast("That nick name was not found.");
    return;
  }

  if (matches.length > 1) {
    showToast("That nick name matches more than one account.");
    return;
  }

  const target = matches[0];
  const senderName = getSessionNickname(session, users, adminCredentials);

  if (session.role === target.role && session.username === target.username) {
    showToast("Pick a different nick name.");
    return;
  }

  if (session.role === "user") {
    const senderAccount = users[session.username];
    if (!senderAccount) {
      logout();
      return;
    }

    if (senderAccount.balance < amount) {
      showToast(`You need ${amount - senderAccount.balance} more ByteCoin.`);
      return;
    }

    senderAccount.balance -= amount;
    addHistoryEntry(senderAccount, {
      title: `Gave ${amount} ByteCoin`,
      detail: `Sent to ${target.nickname}`
    });
  }

  if (target.role === "admin") {
    if (!Array.isArray(adminCredentials.history)) {
      adminCredentials.history = [];
    }

    addHistoryEntry(adminCredentials, {
      title: `Got ${amount} ByteCoin`,
      detail: `Received from ${senderName}`
    });
    saveAdminCredentials(adminCredentials);
  } else {
    const targetAccount = users[target.username];
    if (!targetAccount) {
      render();
      showToast("That account is gone now.");
      return;
    }

    targetAccount.balance += amount;
    addHistoryEntry(targetAccount, {
      title: `Got ${amount} ByteCoin`,
      detail: `Received from ${senderName}`
    });
  }

  saveUsers(users);
  isGiftOpen = false;
  applyGiftDock();
  render();
  showToast(`${amount} ByteCoin sent to ${target.nickname}.`);
}

function render() {
  const session = loadSession();

  if (!session) {
    homeScreen.hidden = false;
    walletScreen.hidden = true;
    headerWallet.hidden = true;
    topSwitch.hidden = true;
    adminTopSwitch.hidden = true;
    walletPanel.hidden = false;
    adminStorePanel.hidden = true;
    adminTodoPanel.hidden = true;
    adminSettingsPanel.hidden = true;
    adminUserHistoryPanel.hidden = true;
    adminUserHistoryButton.hidden = true;
    storePanel.hidden = true;
    todoPanel.hidden = true;
    historyPanel.hidden = true;
    userSettingsView.hidden = true;
    balanceEl.textContent = "0 ByteCoin";
    renderAccountList();
    currentUserEl.textContent = "Signed Out";
    currentRoleEl.textContent = "Choose a mode to begin.";
    headerGreetingEl.textContent = "Welcome";
    dashboardBalanceEl.textContent = "0 ByteCoin";
    balanceNoteEl.textContent = "New accounts start with 0 ByteCoin.";
    giftDock.hidden = true;
    isGiftOpen = false;
    applyGiftDock();
    renderStoreList(null);
    renderTodoList(null);
    renderHistoryList(null);
    userPanel.hidden = true;
    adminPanel.hidden = true;
    createPanel.hidden = true;
    settingsPanel.hidden = true;
    return;
  }

  homeScreen.hidden = true;
  walletScreen.hidden = false;
  headerWallet.hidden = false;
  dashboard.hidden = false;
  giftDock.hidden = false;
  applyGiftDock();

  if (session.role === "admin") {
    const adminCredentials = loadAdminCredentials();

    currentTopView = "wallet";
    balanceEl.textContent = "Infinite ByteCoin";
    currentUserEl.textContent = "Signed In";
    currentRoleEl.textContent = "Admin account";
    renderHeaderGreeting(adminCredentials.nickname || defaultAdminNickname);
    dashboardBalanceEl.textContent = "Infinite ByteCoin";
    balanceNoteEl.textContent = "Admin can manage the shop and to do lists.";
    topSwitch.hidden = true;
    adminTopSwitch.hidden = false;
    adminUserHistoryButton.hidden = false;
    walletPanel.hidden = false;
    storePanel.hidden = true;
    todoPanel.hidden = true;
    historyPanel.hidden = true;
    userSettingsView.hidden = true;
    populateAdminSettings(adminCredentials);
    renderStoreList(null);
    renderTodoList(null);
    renderHistoryList(null);
    renderAdminUserHistory();
    applyAdminView();
    return;
  }

  const users = loadUsers();
  const account = users[session.username];

  if (!account) {
    logout();
    return;
  }

  if (!Array.isArray(account.completedTodoIds)) {
    account.completedTodoIds = [];
    saveUsers(users);
  }

  if (account.role !== "admin" && !Array.isArray(account.history)) {
    account.history = [];
    saveUsers(users);
  }

  if (!Array.isArray(account.history)) {
    account.history = [];
    saveUsers(users);
  }

  balanceEl.textContent = `${formatByteCoinAmount(account.balance)} ByteCoin`;
  currentUserEl.textContent = "Signed In";
  currentRoleEl.textContent = account.role === "admin" ? "Admin account" : "User account";
  renderHeaderGreeting(account.nickname || session.username);
  dashboardBalanceEl.textContent = `${formatByteCoinAmount(account.balance)} ByteCoin`;
  balanceNoteEl.textContent = "Switch between wallet, store, and to do.";
  topSwitch.hidden = false;
  adminTopSwitch.hidden = true;
  adminStorePanel.hidden = true;
  adminTodoPanel.hidden = true;
  adminSettingsPanel.hidden = true;
  populateUserSettings(account, session.username);
  renderStoreList(account);
  renderTodoList(account);
  renderHistoryList(account);
  applyTopView();
}

function setTopView(view) {
  currentTopView = view;
  applyTopView();
}

function applyTopView() {
  const showWallet = currentTopView === "wallet";
  const showStore = currentTopView === "store";
  const showTodo = currentTopView === "todo";
  const showHistory = currentTopView === "history";
  const showSettings = currentTopView === "settings";

  walletPanel.hidden = !showWallet;
  storePanel.hidden = !showStore;
  todoPanel.hidden = !showTodo;
  historyPanel.hidden = !showHistory;
  userSettingsView.hidden = !showSettings;
  walletTab.classList.toggle("active", showWallet);
  storeTab.classList.toggle("active", showStore);
  todoTab.classList.toggle("active", showTodo);
  historyTab.classList.toggle("active", showHistory);
  userSettingsTab.classList.toggle("active", showSettings);
}

function setAdminView(view) {
  currentAdminView = view;
  applyAdminView();
}

function applyAdminView() {
  const showWallet = currentAdminView === "wallet";
  const showShop = currentAdminView === "shop";
  const showTodoList = currentAdminView === "todo-list";
  const showStore = currentAdminView === "store";
  const showTodo = currentAdminView === "todo";
  const showSettings = currentAdminView === "settings";
  const showUserHistory = currentAdminView === "user-history";
  walletPanel.hidden = !showWallet;
  storePanel.hidden = !showShop;
  todoPanel.hidden = !showTodoList;
  historyPanel.hidden = true;
  userSettingsView.hidden = true;
  adminStorePanel.hidden = !showStore;
  adminTodoPanel.hidden = !showTodo;
  adminSettingsPanel.hidden = !showSettings;
  adminUserHistoryPanel.hidden = !showUserHistory;
  adminUserHistoryButton.hidden = !isAdminSession();
  adminWalletButton.classList.toggle("active", showWallet);
  adminShopButton.classList.toggle("active", showShop);
  adminTodoListButton.classList.toggle("active", showTodoList);
  adminStoreButton.classList.toggle("active", showStore);
  adminTodoButton.classList.toggle("active", showTodo);
  adminSettingsButton.classList.toggle("active", showSettings);

  if (showUserHistory) {
    renderAdminUserHistory();
  }
}

function renderStoreList(account) {
  const items = loadStoreItems();
  storeList.innerHTML = "";
  const isAdmin = isAdminSession();

  if (!items.length) {
    storeList.innerHTML = `
      <article class="card item-card">
        <p class="card-label">Store</p>
        <h3>Nothing in the store yet.</h3>
        <p class="card-text">Admin can add items later.</p>
      </article>
    `;
    return;
  }

  items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "card item-card";
    const canBuy = account ? account.balance >= item.price : false;
    card.innerHTML = `
      <p class="card-label">Store Item</p>
      <h3>${escapeHtml(item.name)}</h3>
      <p class="item-meta">${item.price} ByteCoin</p>
      <div class="item-actions">
        ${isAdmin ? '<button type="button" class="submit-button quiet-button delete-button">Delete Item</button>' : ""}
        ${account ? `<button type="button" class="submit-button"${canBuy ? "" : " disabled"}>${canBuy ? "Buy Item" : "Not Enough ByteCoin"}</button>` : ""}
      </div>
    `;

    const buttons = card.querySelectorAll("button");
    if (isAdmin) {
      buttons[0].addEventListener("click", () => deleteStoreItem(item.id));
    }
    if (account) {
      const buyButton = isAdmin ? buttons[1] : buttons[0];
      buyButton.addEventListener("click", () => buyStoreItem(item.id));
    }

    storeList.appendChild(card);
  });
}

function renderTodoList(account) {
  const items = loadTodoItems();
  todoList.innerHTML = "";
  const isAdmin = isAdminSession();

  if (!items.length) {
    todoList.innerHTML = `
      <article class="card item-card">
        <p class="card-label">To Do</p>
        <h3>Nothing in to do yet.</h3>
        <p class="card-text">Admin can add tasks later.</p>
      </article>
    `;
    return;
  }

  items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "card item-card";
    const todoState = account ? getTodoState(account, item) : null;
    const buttonLabel = todoState ? getTodoButtonLabel(todoState) : "";
    card.innerHTML = `
      <p class="card-label">To Do Item</p>
      <h3>${escapeHtml(item.name)}</h3>
      <p class="item-meta">Reward: ${item.reward} ByteCoin</p>
      <p class="card-text">Reset: ${escapeHtml(formatTodoResetMode(item.resetMode))}${todoState && !todoState.available && todoState.detail ? ` • ${escapeHtml(todoState.detail)}` : ""}</p>
      <div class="item-actions">
        ${isAdmin ? '<button type="button" class="submit-button quiet-button delete-button">Delete Item</button>' : ""}
        ${account ? `<button type="button" class="submit-button alt-button"${todoState && !todoState.available ? " disabled" : ""}>${escapeHtml(buttonLabel)}</button>` : ""}
      </div>
    `;

    const buttons = card.querySelectorAll("button");
    if (isAdmin) {
      buttons[0].addEventListener("click", () => deleteTodoItem(item.id));
    }
    if (account && todoState && todoState.available) {
      const todoButton = isAdmin ? buttons[1] : buttons[0];
      todoButton.addEventListener("click", () => completeTodoItem(item.id));
    }

    todoList.appendChild(card);
  });
}

function renderHistoryList(account) {
  historyList.innerHTML = "";

  if (!account || !Array.isArray(account.history) || !account.history.length) {
    historyList.innerHTML = `
      <article class="card history-card">
        <p class="card-label">History</p>
        <h3>Nothing yet.</h3>
        <p class="card-text">Buy something or complete a to do to build your history.</p>
      </article>
    `;
    return;
  }

  [...account.history]
    .slice()
    .reverse()
    .forEach((entry) => {
      const card = document.createElement("article");
      card.className = "card history-card";
      card.innerHTML = `
        <p class="card-label">History</p>
        <h3>${escapeHtml(entry.title)}</h3>
        <p class="card-text">${escapeHtml(entry.detail)}</p>
        <p class="history-time">${escapeHtml(formatHistoryTime(entry.createdAt))}</p>
      `;
      historyList.appendChild(card);
    });
}

function renderAdminUserHistory() {
  const users = loadUsers();
  const names = Object.keys(users).sort((left, right) => left.localeCompare(right));
  adminUserHistoryList.innerHTML = "";
  adminUserHistoryDetail.innerHTML = "";

  if (!names.length) {
    adminUserHistoryList.innerHTML = `
      <article class="card history-card">
        <h3>No users yet.</h3>
        <p class="card-text">Make a user account to see balance and history here.</p>
      </article>
    `;
    adminUserHistoryDetail.innerHTML = `
      <article class="history-card">
        <h3>Nothing selected.</h3>
        <p class="card-text">User details will show here.</p>
      </article>
    `;
    selectedAdminHistoryUser = "";
    return;
  }

  if (!selectedAdminHistoryUser || !users[selectedAdminHistoryUser]) {
    selectedAdminHistoryUser = names[0];
  }

  names.forEach((username) => {
    const account = users[username];
    const button = document.createElement("button");
    button.type = "button";
    button.className = "switch-button admin-user-button";
    button.classList.toggle("active", username === selectedAdminHistoryUser);
    button.innerHTML = `
      <span>${escapeHtml(account.nickname || username)}</span>
      <small>${escapeHtml(username)}</small>
    `;
    button.addEventListener("click", () => {
      selectedAdminHistoryUser = username;
      renderAdminUserHistory();
    });
    adminUserHistoryList.appendChild(button);
  });

  const selectedAccount = users[selectedAdminHistoryUser];
  const historyEntries = Array.isArray(selectedAccount.history) ? [...selectedAccount.history].slice().reverse() : [];
  const historyMarkup = historyEntries.length
    ? historyEntries.map((entry) => `
      <article class="history-card admin-history-entry">
        <h3>${escapeHtml(entry.title)}</h3>
        <p class="card-text">${escapeHtml(entry.detail)}</p>
        <p class="history-time">${escapeHtml(formatHistoryTime(entry.createdAt))}</p>
      </article>
    `).join("")
    : `
      <article class="history-card admin-history-entry">
        <h3>Nothing yet.</h3>
        <p class="card-text">This user has no history yet.</p>
      </article>
    `;

  adminUserHistoryDetail.innerHTML = `
    <article class="history-card admin-user-summary">
      <p class="card-label">User</p>
      <h3>${escapeHtml(selectedAccount.nickname || selectedAdminHistoryUser)}</h3>
      <p class="card-text">Username: ${escapeHtml(selectedAdminHistoryUser)}</p>
      <p class="card-text">Balance: ${escapeHtml(formatByteCoinAmount(selectedAccount.balance || 0))} ByteCoin</p>
    </article>
    <div class="admin-history-entries">${historyMarkup}</div>
  `;
}

function renderAccountList() {
  const users = loadUsers();
  const names = Object.keys(users).sort((left, right) => left.localeCompare(right));
  accountList.innerHTML = "";

  if (!names.length) {
    accountList.innerHTML = `
      <article class="card account-row">
        <div>
          <p class="card-label">Accounts</p>
          <div class="account-name">No saved accounts.</div>
        </div>
      </article>
    `;
    return;
  }

  names.forEach((username) => {
    const row = document.createElement("article");
    row.className = "card account-row";
    row.innerHTML = `
      <div class="account-info">
        <p class="card-label">Account</p>
        <div class="account-name">${escapeHtml(username)}</div>
        <div class="card-text">${escapeHtml(users[username].nickname || username)}</div>
        <div class="card-text">${escapeHtml(users[username].role === "admin" ? "Admin account" : "User account")}</div>
      </div>
      <form class="account-delete-form">
        <input type="password" name="password" placeholder="Password" aria-label="Password for ${escapeHtml(username)}" required>
        <button type="submit" class="submit-button quiet-button">Delete</button>
      </form>
    `;
    row.querySelector("form").addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(event.currentTarget);
      const password = String(formData.get("password") || "");
      deleteUserAccount(username, password);
    });
    accountList.appendChild(row);
  });
}

function populateUserSettings(account, username) {
  userSettingsForm.elements.nickname.value = account.nickname || "";
  userSettingsForm.elements.username.value = username || "";
  userSettingsForm.elements.animal.value = account.recoveryAnimal || "";
  userSettingsForm.elements.currentPassword.value = "";
  userSettingsForm.elements.newPassword.value = "";
}

function populateAdminSettings(credentials) {
  adminSettingsForm.elements.username.value = credentials.username || defaultAdminUsername;
  adminSettingsForm.elements.nickname.value = credentials.nickname || defaultAdminNickname;
  adminSettingsForm.elements.animal.value = credentials.recoveryAnimal || defaultAdminAnimal;
  adminSettingsForm.elements.currentPassword.value = "";
  adminSettingsForm.elements.newPassword.value = "";
}

function isAdminSession() {
  const session = loadSession();
  return Boolean(session && session.role === "admin");
}

function loadUsers() {
  try {
    const savedUsers = JSON.parse(localStorage.getItem(usersKey));
    if (!savedUsers || typeof savedUsers !== "object") {
      return {};
    }

    Object.values(savedUsers).forEach((account) => {
      if (!account || typeof account !== "object") {
        return;
      }

      if (account.role !== "admin") {
        account.role = "user";
      }

      if (!normalizeName(account.nickname)) {
        account.nickname = "";
      }

      if (!normalizeName(account.recoveryAnimal)) {
        account.recoveryAnimal = "";
      }

      if (!account.todoProgress || typeof account.todoProgress !== "object") {
        account.todoProgress = {};
      }
    });

    return savedUsers;
  } catch {
    return {};
  }
}

function saveUsers(users) {
  localStorage.setItem(usersKey, JSON.stringify(users));
}

function loadAdminCredentials() {
  try {
    const savedCredentials = JSON.parse(localStorage.getItem(adminCredentialsKey));
    if (!savedCredentials || typeof savedCredentials !== "object") {
      return {
        role: "admin",
        username: defaultAdminUsername,
        nickname: defaultAdminNickname,
        password: defaultAdminPassword,
        recoveryAnimal: defaultAdminAnimal,
        history: []
      };
    }

    const savedUsername = normalizeName(savedCredentials.username);
    const nextUsername = !savedUsername || savedUsername === "Admin"
      ? defaultAdminUsername
      : savedUsername;

    return {
      role: "admin",
      username: nextUsername,
      nickname: normalizeName(savedCredentials.nickname) || defaultAdminNickname,
      password: String(savedCredentials.password || defaultAdminPassword),
      recoveryAnimal: normalizeName(savedCredentials.recoveryAnimal) || defaultAdminAnimal,
      history: Array.isArray(savedCredentials.history) ? savedCredentials.history : []
    };
  } catch {
    return {
      role: "admin",
      username: defaultAdminUsername,
      nickname: defaultAdminNickname,
      password: defaultAdminPassword,
      recoveryAnimal: defaultAdminAnimal,
      history: []
    };
  }
}

function saveAdminCredentials(credentials) {
  localStorage.setItem(adminCredentialsKey, JSON.stringify({
    username: normalizeName(credentials.username) || defaultAdminUsername,
    nickname: normalizeName(credentials.nickname) || defaultAdminNickname,
    password: String(credentials.password || defaultAdminPassword),
    recoveryAnimal: normalizeName(credentials.recoveryAnimal) || defaultAdminAnimal,
    history: Array.isArray(credentials.history) ? credentials.history : []
  }));
}

function clearAllUsersOnce() {
  if (localStorage.getItem(usersResetKey) === "done") {
    return;
  }

  localStorage.removeItem(usersKey);
  localStorage.removeItem(sessionKey);
  localStorage.setItem(usersResetKey, "done");
}

function addHistoryEntry(account, entry) {
  if (!Array.isArray(account.history)) {
    account.history = [];
  }

  account.history.push({
    title: entry.title,
    detail: entry.detail,
    createdAt: new Date().toISOString()
  });
}

function clearTodoFromUsers(itemId) {
  const users = loadUsers();
  let changed = false;

  Object.values(users).forEach((account) => {
    if (account.todoProgress && typeof account.todoProgress === "object" && account.todoProgress[itemId]) {
      delete account.todoProgress[itemId];
      changed = true;
    }

    if (!Array.isArray(account.completedTodoIds)) {
      return;
    }

    const nextIds = account.completedTodoIds.filter((entry) => entry !== itemId);
    if (nextIds.length !== account.completedTodoIds.length) {
      account.completedTodoIds = nextIds;
      changed = true;
    }
  });

  if (changed) {
    saveUsers(users);
  }
}

function loadStoreItems() {
  try {
    const savedItems = JSON.parse(localStorage.getItem(storeKey));
    return Array.isArray(savedItems) ? savedItems : [];
  } catch {
    return [];
  }
}

function saveStoreItems(items) {
  localStorage.setItem(storeKey, JSON.stringify(items));
}

function loadTodoItems() {
  try {
    const savedItems = JSON.parse(localStorage.getItem(todoKey));
    if (!Array.isArray(savedItems)) {
      return [];
    }

    return savedItems.map((item) => ({
      ...item,
      resetMode: normalizeTodoResetMode(item.resetMode)
    }));
  } catch {
    return [];
  }
}

function saveTodoItems(items) {
  localStorage.setItem(todoKey, JSON.stringify(items));
}

function loadSession() {
  try {
    const session = JSON.parse(localStorage.getItem(sessionKey));
    return session && typeof session === "object" ? session : null;
  } catch {
    return null;
  }
}

function saveSession(session) {
  localStorage.setItem(sessionKey, JSON.stringify(session));
}

function normalizeName(value) {
  return String(value || "").trim();
}

function findAccountsByNickname(nickname, users, adminCredentials) {
  const needle = nickname.toLowerCase();
  const matches = Object.keys(users)
    .filter((username) => normalizeName(users[username].nickname).toLowerCase() === needle)
    .map((username) => ({
      role: "user",
      username,
      nickname: normalizeName(users[username].nickname) || username
    }));

  if (normalizeName(adminCredentials.nickname).toLowerCase() === needle) {
    matches.push({
      role: "admin",
      username: adminCredentials.username,
      nickname: adminCredentials.nickname || defaultAdminNickname
    });
  }

  return matches;
}

function getSessionNickname(session, users, adminCredentials) {
  if (!session) {
    return "Unknown";
  }

  if (session.role === "admin") {
    return adminCredentials.nickname || defaultAdminNickname;
  }

  const account = users[session.username];
  return account ? account.nickname || session.username : session.username;
}

function buildId(prefix) {
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 100000)}`;
}

function normalizeTodoResetMode(value) {
  return todoResetModes.includes(value) ? value : "once-ever";
}

function formatTodoResetMode(value) {
  switch (normalizeTodoResetMode(value)) {
    case "one-hour":
      return "One Hour";
    case "one-day":
      return "One Day";
    case "one-week":
      return "One Week";
    case "one-month":
      return "One Month";
    case "infinity":
      return "Infinity";
    default:
      return "Once Ever";
  }
}

function getTodoCooldownMs(value) {
  switch (normalizeTodoResetMode(value)) {
    case "one-hour":
      return 60 * 60 * 1000;
    case "one-day":
      return 24 * 60 * 60 * 1000;
    case "one-week":
      return 7 * 24 * 60 * 60 * 1000;
    case "one-month":
      return 30 * 24 * 60 * 60 * 1000;
    case "infinity":
      return 0;
    default:
      return Number.POSITIVE_INFINITY;
  }
}

function getTodoState(account, item) {
  const resetMode = normalizeTodoResetMode(item.resetMode);
  const completedIds = Array.isArray(account.completedTodoIds) ? account.completedTodoIds : [];
  const progress = account.todoProgress && typeof account.todoProgress === "object" ? account.todoProgress[item.id] : null;

  if (resetMode === "infinity") {
    return {
      available: true,
      detail: "Can repeat right away"
    };
  }

  if (resetMode === "once-ever") {
    const done = completedIds.includes(item.id) || Boolean(progress && progress.completedAt);
    return {
      available: !done,
      detail: done ? "Done forever" : "",
      message: "That to do can only be done once."
    };
  }

  if (!progress || !progress.completedAt) {
    return {
      available: true,
      detail: ""
    };
  }

  const completedAt = new Date(progress.completedAt).getTime();
  if (Number.isNaN(completedAt)) {
    return {
      available: true,
      detail: ""
    };
  }

  const cooldownMs = getTodoCooldownMs(resetMode);
  const nextReadyAt = completedAt + cooldownMs;
  const remainingMs = nextReadyAt - Date.now();

  if (remainingMs <= 0) {
    return {
      available: true,
      detail: "Ready again"
    };
  }

  return {
    available: false,
    detail: `Ready in ${formatRemainingTime(remainingMs)}`,
    message: `This to do resets in ${formatRemainingTime(remainingMs)}.`
  };
}

function getTodoButtonLabel(todoState) {
  if (!todoState.available) {
    return todoState.detail || "Not Ready";
  }

  if (todoState.detail === "Ready again") {
    return "Do Again";
  }

  if (todoState.detail === "Can repeat right away") {
    return "Do Again";
  }

  return "Complete To Earn ByteCoin";
}

function buildGreeting(name) {
  const hour = new Date().getHours();
  let greeting = "Good evening";

  if (hour < 12) {
    greeting = "Good morning";
  } else if (hour < 18) {
    greeting = "Good afternoon";
  }

  return `${greeting} ${name}`;
}

function renderHeaderGreeting(name) {
  const hour = new Date().getHours();
  let greeting = "Good evening";

  if (hour < 12) {
    greeting = "Good morning";
  } else if (hour < 18) {
    greeting = "Good afternoon";
  }

  headerGreetingEl.innerHTML = `<span class="greeting-prefix">${escapeHtml(greeting)}</span> <span class="greeting-name">${escapeHtml(name)}</span>`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("\"", "&quot;")
    .replaceAll("'", "&#39;");
}

function formatHistoryTime(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "Unknown time";
  }

  return date.toLocaleString();
}

function formatByteCoinAmount(value) {
  const amount = Number(value) || 0;
  if (amount > 10000) {
    return "10000+";
  }

  return amount.toLocaleString();
}

function formatRemainingTime(value) {
  const totalMinutes = Math.max(1, Math.ceil(value / (60 * 1000)));
  const totalHours = Math.ceil(value / (60 * 60 * 1000));
  const totalDays = Math.ceil(value / (24 * 60 * 60 * 1000));

  if (value < 60 * 60 * 1000) {
    return `${totalMinutes} minute${totalMinutes === 1 ? "" : "s"}`;
  }

  if (value < 24 * 60 * 60 * 1000) {
    return `${totalHours} hour${totalHours === 1 ? "" : "s"}`;
  }

  return `${totalDays} day${totalDays === 1 ? "" : "s"}`;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timeout);
  showToast.timeout = setTimeout(() => toast.classList.remove("show"), 2200);
}
