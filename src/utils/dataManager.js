// Data management utilities for admin CRUD operations

// Community Submissions
export const getSubmissions = () => {
  return JSON.parse(localStorage.getItem("submissions") || "[]");
};

export const addSubmission = (submission) => {
  const submissions = getSubmissions();
  const newSubmission = {
    id: Date.now().toString(),
    ...submission,
    status: "pending",
    createdAt: new Date().toISOString()
  };
  submissions.push(newSubmission);
  localStorage.setItem("submissions", JSON.stringify(submissions));
  return newSubmission;
};

export const updateSubmission = (id, updates) => {
  const submissions = getSubmissions();
  const index = submissions.findIndex(s => s.id === id);
  if (index !== -1) {
    submissions[index] = { ...submissions[index], ...updates };
    localStorage.setItem("submissions", JSON.stringify(submissions));
    return submissions[index];
  }
  return null;
};

export const deleteSubmission = (id) => {
  const submissions = getSubmissions();
  const filtered = submissions.filter(s => s.id !== id);
  localStorage.setItem("submissions", JSON.stringify(filtered));
  return true;
};

// Events & Rides
export const getRides = () => {
  const customRides = JSON.parse(localStorage.getItem("rides") || "[]");
  const defaultRides = JSON.parse(localStorage.getItem("defaultRides") || "[]");
  return [...defaultRides, ...customRides];
};

export const addRide = (ride) => {
  const rides = JSON.parse(localStorage.getItem("rides") || "[]");
  const newRide = {
    id: Date.now().toString(),
    ...ride,
    createdAt: new Date().toISOString()
  };
  rides.push(newRide);
  localStorage.setItem("rides", JSON.stringify(rides));
  return newRide;
};

export const updateRide = (id, updates) => {
  const rides = JSON.parse(localStorage.getItem("rides") || "[]");
  const index = rides.findIndex(r => r.id === id);
  if (index !== -1) {
    rides[index] = { ...rides[index], ...updates };
    localStorage.setItem("rides", JSON.stringify(rides));
    return rides[index];
  }
  return null;
};

export const deleteRide = (id) => {
  const rides = JSON.parse(localStorage.getItem("rides") || "[]");
  const filtered = rides.filter(r => r.id !== id);
  localStorage.setItem("rides", JSON.stringify(filtered));
  return true;
};

// Contests
export const getContests = () => {
  const customContests = JSON.parse(localStorage.getItem("contests") || "[]");
  const defaultContests = JSON.parse(localStorage.getItem("defaultContests") || "[]");
  return [...defaultContests, ...customContests];
};

export const addContest = (contest) => {
  const contests = JSON.parse(localStorage.getItem("contests") || "[]");
  const newContest = {
    id: Date.now().toString(),
    ...contest,
    createdAt: new Date().toISOString()
  };
  contests.push(newContest);
  localStorage.setItem("contests", JSON.stringify(contests));
  return newContest;
};

export const updateContest = (id, updates) => {
  const contests = JSON.parse(localStorage.getItem("contests") || "[]");
  const index = contests.findIndex(c => c.id === id);
  if (index !== -1) {
    contests[index] = { ...contests[index], ...updates };
    localStorage.setItem("contests", JSON.stringify(contests));
    return contests[index];
  }
  return null;
};

export const deleteContest = (id) => {
  const contests = JSON.parse(localStorage.getItem("contests") || "[]");
  const filtered = contests.filter(c => c.id !== id);
  localStorage.setItem("contests", JSON.stringify(filtered));
  return true;
};

// Products
export const getProducts = () => {
  return JSON.parse(localStorage.getItem("products") || "[]");
};

export const addProduct = (product) => {
  const products = getProducts();
  const newProduct = {
    id: Date.now().toString(),
    ...product,
    createdAt: new Date().toISOString()
  };
  products.push(newProduct);
  localStorage.setItem("products", JSON.stringify(products));
  return newProduct;
};

export const updateProduct = (id, updates) => {
  const products = getProducts();
  const index = products.findIndex(p => p.id === id);
  if (index !== -1) {
    products[index] = { ...products[index], ...updates };
    localStorage.setItem("products", JSON.stringify(products));
    return products[index];
  }
  return null;
};

export const deleteProduct = (id) => {
  const products = getProducts();
  const filtered = products.filter(p => p.id !== id);
  localStorage.setItem("products", JSON.stringify(filtered));
  return true;
};

// Initialize default data
export const initializeDefaultData = () => {
  // Initialize default rides if not exists
  if (!localStorage.getItem("defaultRides")) {
    const { upcomingRides } = require("../data/communityData");
    localStorage.setItem("defaultRides", JSON.stringify(upcomingRides));
  }

  // Initialize default contests if not exists
  if (!localStorage.getItem("defaultContests")) {
    const { contests } = require("../data/communityData");
    localStorage.setItem("defaultContests", JSON.stringify(contests));
  }
};

