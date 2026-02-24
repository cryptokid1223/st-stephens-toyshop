export const ACCESS_CODE = "SAINTS2025";

export const ACTIVE_WEEK = "Week of January 6, 2025";

export type Toy = {
  id: string;
  name: string;
  description: string;
  category: "boys" | "girls";
  imageUrl: string;
  quantity: number;
  weekLabel: string;
};

export const toys: Toy[] = [
  {
    id: "1",
    name: "Fire Dragon",
    description: "A super cool dragon that breathes pretend fire!",
    category: "boys",
    imageUrl: "/toys/dragon.png",
    quantity: 3,
    weekLabel: ACTIVE_WEEK,
  },
  {
    id: "2",
    name: "Race Car",
    description: "Zoom zoom! The fastest car in school!",
    category: "boys",
    imageUrl: "/toys/racecar.png",
    quantity: 2,
    weekLabel: ACTIVE_WEEK,
  },
  {
    id: "3",
    name: "Robot Buddy",
    description: "Your new best robot friend!",
    category: "boys",
    imageUrl: "/toys/robot.png",
    quantity: 0,
    weekLabel: ACTIVE_WEEK,
  },
  {
    id: "4",
    name: "Rainbow Unicorn",
    description: "A magical unicorn with a rainbow mane!",
    category: "girls",
    imageUrl: "/toys/unicorn.png",
    quantity: 4,
    weekLabel: ACTIVE_WEEK,
  },
  {
    id: "5",
    name: "Flower Crown",
    description: "A beautiful crown fit for a princess!",
    category: "girls",
    imageUrl: "/toys/crown.png",
    quantity: 1,
    weekLabel: ACTIVE_WEEK,
  },
  {
    id: "6",
    name: "Butterfly Ring",
    description: "A sparkly butterfly ring for your finger!",
    category: "girls",
    imageUrl: "/toys/butterfly.png",
    quantity: 5,
    weekLabel: ACTIVE_WEEK,
  },
];

export const GRADES = [
  "Pre-K",
  "Kindergarten",
  "1st Grade",
  "2nd Grade",
  "3rd Grade",
  "4th Grade",
  "5th Grade",
];

export type AdminOrderStatus = "Pending" | "Delivered" | "Cancelled";

export type AdminOrder = {
  id: string;
  studentFirstName: string;
  studentLastName: string;
  grade: string;
  teacherName: string;
  toyName: string;
  weekLabel: string;
  submittedAt: string;
  status: AdminOrderStatus;
};

export const mockOrders: AdminOrder[] = [
  {
    id: "o1",
    studentFirstName: "Liam",
    studentLastName: "S.",
    grade: "1st Grade",
    teacherName: "Ms. Smith",
    toyName: "Fire Dragon",
    weekLabel: ACTIVE_WEEK,
    submittedAt: "2025-01-06T14:00:00.000Z",
    status: "Pending",
  },
  {
    id: "o2",
    studentFirstName: "Emma",
    studentLastName: "J.",
    grade: "2nd Grade",
    teacherName: "Mr. Jones",
    toyName: "Rainbow Unicorn",
    weekLabel: ACTIVE_WEEK,
    submittedAt: "2025-01-06T15:30:00.000Z",
    status: "Delivered",
  },
  {
    id: "o3",
    studentFirstName: "Noah",
    studentLastName: "P.",
    grade: "Kindergarten",
    teacherName: "Mrs. Lee",
    toyName: "Race Car",
    weekLabel: ACTIVE_WEEK,
    submittedAt: "2025-01-07T10:15:00.000Z",
    status: "Pending",
  },
];

export const ADMIN_PASSWORD = "admin123";

