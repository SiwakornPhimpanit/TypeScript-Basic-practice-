// สร้าง Type (หรือ Interface)
type Address = {
  street: string;
  city: string;
  country: string;
};

type User = {
  name: string;
  age: number;
  isActive: boolean;
  hobbies: string[];
  address: Address;
};

// สร้างข้อมูลตาม Type
const user: User = {
  name: "Stamp",
  age: 25,
  isActive: true,
  hobbies: ["Reading", "Gaming", "Coding"],
  address: {
    street: "123 Main St",
    city: "Kalasin",
    country: "Thailand",
  },
};

// แสดงผล
console.log("Name:", user.name);
console.log("Age:", user.age);
console.log("Active:", user.isActive);
console.log("Hobbies:", user.hobbies.join(", "));
console.log("Address:", `${user.address.street}, ${user.address.city}, ${user.address.country}`);