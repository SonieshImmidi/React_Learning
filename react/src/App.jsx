import Card from "./components/Card/index.jsx";
import './App.css'
function App() {
  const list_a = [
  { id: 1, name: "Soniesh", age: 23, batch: "m7" },
  { id: 2, name: "Soni", age: 24, batch: "m7" },
  { id: 3, name: "Sonie", age: 23, batch: "m7" },
  { id: 4, name: "Rahul", age: 22, batch: "m8" },
  { id: 5, name: "Priya", age: 25, batch: "m8" },
  { id: 6, name: "Amit", age: 21, batch: "m9" },
  { id: 7, name: "Sneha", age: 24, batch: "m9" },
  { id: 8, name: "Arjun", age: 23, batch: "m10" },
  { id: 9, name: "Kiran", age: 26, batch: "m10" },
  { id: 10, name: "Neha", age: 22, batch: "m11" },
  { id: 11, name: "Rohit", age: 27, batch: "m11" },
  { id: 12, name: "Pooja", age: 23, batch: "m12" },
  { id: 13, name: "Vikram", age: 25, batch: "m12" },
  { id: 14, name: "Anjali", age: 21, batch: "m13" },
  { id: 15, name: "Suresh", age: 28, batch: "m13" },
  { id: 16, name: "Divya", age: 24, batch: "m14" },
  { id: 17, name: "Manoj", age: 22, batch: "m14" },
  { id: 18, name: "Kavya", age: 26, batch: "m15" },
  { id: 19, name: "Ajay", age: 23, batch: "m15" },
  { id: 20, name: "Meena", age: 25, batch: "m16" },
  { id: 21, name: "Varun", age: 21, batch: "m16" },
  { id: 22, name: "Swathi", age: 27, batch: "m17" },
  { id: 23, name: "Nikhil", age: 24, batch: "m17" },
  { id: 24, name: "Harsha", age: 22, batch: "m18" },
  { id: 25, name: "Lakshmi", age: 26, batch: "m18" },
  { id: 26, name: "Praveen", age: 23, batch: "m19" },
  { id: 27, name: "Deepa", age: 25, batch: "m19" },
  { id: 28, name: "Sanjay", age: 28, batch: "m20" },
  { id: 29, name: "Aishwarya", age: 21, batch: "m20" },
  { id: 30, name: "Teja", age: 24, batch: "m21" },
  { id: 31, name: "Naveen", age: 22, batch: "m21" },
  { id: 32, name: "Bhavana", age: 27, batch: "m22" },
  { id: 33, name: "Ramesh", age: 23, batch: "m22" },
  { id: 34, name: "Keerthi", age: 26, batch: "m23" },
  { id: 35, name: "Varsha", age: 24, batch: "m23" },
  { id: 36, name: "Girish", age: 21, batch: "m24" },
  { id: 37, name: "Sravani", age: 25, batch: "m24" },
  { id: 38, name: "Abhishek", age: 28, batch: "m25" },
  { id: 39, name: "Monika", age: 22, batch: "m25" },
  { id: 40, name: "Tarun", age: 23, batch: "m26" },
  { id: 41, name: "Chandana", age: 27, batch: "m26" },
  { id: 42, name: "Sai", age: 24, batch: "m27" },
  { id: 43, name: "Akash", age: 26, batch: "m27" },
  { id: 44, name: "Sowmya", age: 21, batch: "m28" },
  { id: 45, name: "Dinesh", age: 25, batch: "m28" },
  { id: 46, name: "Lavanya", age: 22, batch: "m29" },
  { id: 47, name: "Gautham", age: 28, batch: "m29" },
  { id: 48, name: "Ritika", age: 23, batch: "m30" },
  { id: 49, name: "Surya", age: 26, batch: "m30" },
  { id: 50, name: "Nandini", age: 24, batch: "m31" }
];

  return (
    <>
    <header className="header">Student Details</header>
    <div className="container">
      {list_a.map((eachItem)=>(<Card details={eachItem} key={eachItem.key}/>))}
    </div>
    </>
  );
}
export default App;
