// Authentication utilities
const ADMIN_EMAIL = "admin@virtuslyf.com";
const ADMIN_PASSWORD = "Virtus2003";

export const login = (email, password) => {
  // Check admin credentials
  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    const adminUser = {
      id: "admin",
      email: ADMIN_EMAIL,
      name: "Admin",
      role: "admin",
      isAdmin: true
    };
    localStorage.setItem("user", JSON.stringify(adminUser));
    return { success: true, user: adminUser };
  }

  // Check regular user credentials
  const users = JSON.parse(localStorage.getItem("users") || "[]");
  const user = users.find(u => u.email === email && u.password === password);
  
  if (user) {
    const { password: _, ...userWithoutPassword } = user;
    localStorage.setItem("user", JSON.stringify(userWithoutPassword));
    return { success: true, user: userWithoutPassword };
  }

  return { success: false, error: "Invalid email or password" };
};

export const signup = (name, email, password) => {
  const users = JSON.parse(localStorage.getItem("users") || "[]");
  
  // Check if user already exists
  if (users.find(u => u.email === email)) {
    return { success: false, error: "Email already registered" };
  }

  // Create new user
  const newUser = {
    id: Date.now().toString(),
    name,
    email,
    password, // In production, this should be hashed
    role: "user",
    isAdmin: false,
    createdAt: new Date().toISOString(),
    stats: {
      kmDriven: 0,
      ridesAttended: 0,
      modsUploaded: 0,
      badgesEarned: [],
      contestParticipations: 0
    },
    submissions: [],
    rsvps: []
  };

  users.push(newUser);
  localStorage.setItem("users", JSON.stringify(users));
  
  const { password: _, ...userWithoutPassword } = newUser;
  localStorage.setItem("user", JSON.stringify(userWithoutPassword));
  
  return { success: true, user: userWithoutPassword };
};

export const logout = () => {
  localStorage.removeItem("user");
};

export const getCurrentUser = () => {
  const userStr = localStorage.getItem("user");
  if (!userStr) return null;
  return JSON.parse(userStr);
};

export const isAuthenticated = () => {
  return getCurrentUser() !== null;
};

export const isAdmin = () => {
  const user = getCurrentUser();
  return user && user.isAdmin === true;
};

