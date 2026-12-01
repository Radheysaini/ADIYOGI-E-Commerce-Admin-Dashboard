// export const STORAGE_KEYS = {
//   CATEGORIES: "ecom_categories",
//   PRODUCTS: "ecom_products",
//   CUSTOMERS: "ecom_customers",
//   AUTH: "ecom_is_logged_in",
// };

// export function getStoredData(key) {
//   try {
//     const raw = localStorage.getItem(key);
//     return raw ? JSON.parse(raw) : [];
//   } catch {
//     return [];
//   }
// }

// export function saveStoredData(key, data) {
//   localStorage.setItem(key, JSON.stringify(data));
// }

export const STORAGE_KEYS = {
  CATEGORIES: "ecom_categories",
  PRODUCTS: "ecom_products",
  CUSTOMERS: "ecom_customers",
  AUTH: "ecom_is_logged_in",
};

const SEED_DATA = {
  [STORAGE_KEYS.CATEGORIES]: [
    {
      id: 1700000001,
      name: "SmartPhones & Tablets",
      description: "Latest 5G mobile phones, Android devices, iPads, and flagship handsets",
    },
    {
      id: 1700000002,
      name: "Laptops & Computers",
      description: "Ultrabooks, gaming laptops, MacBooks, and desktop workstations",
    },
    {
      id: 1700000003,
      name: "Audio & Wearables",
      description: "Wireless earbuds, noise-canceling headphones, smartwatches, and speakers",
    },
    {
      id: 1700000004,
      name: "Home Appliances",
      description: "Washing machines, refrigerators, air conditioners, and kitchen electronics",
    },
    {
      id: 1700000005,
      name: "Computer Accessories",
      description: "Mechanical keyboards, wireless mice, monitors, chargers, and USB hubs",
    },
  ],
  [STORAGE_KEYS.PRODUCTS]: [
    {
      id: 1700000101,
      name: "Apple iPhone 16 (128GB)",
      category: "SmartPhones & Tablets",
      price: 79900,
      stock: 25,
    },
    {
      id: 1700000102,
      name: "Samsung Galaxy S24 Ultra 5G",
      category: "SmartPhones & Tablets",
      price: 129999,
      stock: 14,
    },
    {
      id: 1700000103,
      name: "Apple MacBook Air M2 (13-inch)",
      category: "Laptops & Computers",
      price: 99900,
      stock: 150,
    },
    {
      id: 1700000104,
      name: "ASUS ROG Strix G16 Gaming Laptop",
      category: "Laptops & Computers",
      price: 114990,
      stock: 8,
    },
    {
      id: 1700000105,
      name: "HP Pavilion 15 Intel Core i5",
      category: "Laptops & Computers",
      price: 62500,
      stock: 23,
    },
    {
      id: 1700000106,
      name: "Sony WH-1000XM5 ANC Headphones",
      category: "Audio & Wearables",
      price: 29990,
      stock: 35,
    },
    {
      id: 1700000107,
      name: "Apple AirPods Pro (2nd Gen)",
      category: "Audio & Wearables",
      price: 24900,
      stock: 100,
    },
    {
      id: 1700000108,
      name: "boAt Nirvana Ion ANC Earbuds",
      category: "Audio & Wearables",
      price: 2499,
      stock: 150,
    },
    {
      id: 1700000109,
      name: "Samsung Galaxy Watch 6 Classic",
      category: "Audio & Wearables",
      price: 26999,
      stock: 21,
    },
    {
      id: 1700000110,
      name: "LG 7 Kg 5-Star Front Load Washing Machine",
      category: "Home Appliances",
      price: 28990,
      stock: 300,
    },
    {
      id: 1700000111,
      name: "Samsung 236L 3-Star Convertible Refrigerator",
      category: "Home Appliances",
      price: 24490,
      stock: 45,
    },
    {
      id: 1700000112,
      name: "Philips Air Fryer HD9200/90",
      category: "Home Appliances",
      price: 6495,
      stock: 45,
    },
    {
      id: 1700000113,
      name: "Logitech MX Master 3S Wireless Mouse",
      category: "Computer Accessories",
      price: 8995,
      stock: 60,
    },
    {
      id: 1700000114,
      name: "Keychron K2 V2 Mechanical Keyboard",
      category: "Computer Accessories",
      price: 9000,
      stock: 33,
    },
  ],
  [STORAGE_KEYS.CUSTOMERS]: [
    {
      id: 1700000201,
      name: "Radhey Saini",
      email: "lrm01375@gmail.com",
      phone: "8905127791",
      city: "Jaipur",
    },
    {
      id: 1700000202,
      name: "Shagun Shrama",
      email: "priyanshi@gmail.com",
      phone: "8830383922",
      city: "Jaipur",
    },
    {
      id: 1700000203,
      name: "Rahul Soni",
      email: "rahulsoni@gmail.com",
      phone: "89282929",
      city: "Jaipur",
    },
    {
      id: 1700000204,
      name: "Vaishnavi Saini",
      email: "rahul@gmail.com",
      phone: "89898929",
      city: "Jaipur",
    },
    {
      id: 1700000205,
      name: "Aryan Sharma",
      email: "aryan@gmail.com",
      phone: "9876543210",
      city: "Delhi",
    },
    {
      id: 1700000206,
      name: "Sandeep Bhosle",
      email: "sanDEEP@gmail.com",
      phone: "9811223344",
      city: "Banglore",
    },
    {
      id: 1700000207,
      name: "Hrash Chaurasiya",
      email: "harsh12@gmail.com",
      phone: "9876543111",
      city: "Delhi",
    },
    {
      id: 1700000208,
      name: "Myank Saini",
      email: "mYANK121@gmail.com",
      phone: "731297832",
      city: "Pune",
    },
    {
      id: 1700000209,
      name: "Shivansh Verma",
      email: "shiv11@gmail.com",
      phone: "5676556982",
      city: "Mumbai",
    },
    {
      id: 1700000210,
      name: "Avinash Saini",
      email: "avi121@gmail.com",
      phone: "473969642",
      city: "Mumbai",
    },
    {
      id: 1700000211,
      name: "Dikshant Saini",
      email: "dikshant.saini@wscubetech",
      phone: "8333127791",
      city: "Mumbai",
    },
  ],
};

export function getStoredData(key) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) {
      const initial = SEED_DATA[key] || [];
      localStorage.setItem(key, JSON.stringify(initial));
      return initial;
    }
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveStoredData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}
