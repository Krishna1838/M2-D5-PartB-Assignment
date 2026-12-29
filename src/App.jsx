import ProfileCard from "./components/ProfileCard";
import ProductCard from "./components/ProductCard";
import Counter from "./components/Counter";
import TextPreview from "./components/TextPreview";
import Password from "./components/Password";
import StudentList from "./components/StudentList";
import DigitalClock from "./components/DigitalClock";
import ThemeSwitcher from "./components/ThemeSwitcher";
import "./App.css";

function App() {
  return (
    <div>
      <h1>React Fundamentals</h1>

      <h2>Task 1 - Profile Cards (JSX and Components)</h2>
      <div className="cards">
        <ProfileCard name="Krishna"
          email="krishna@example.com"
          designation="Frontend Developer"
          image="/profile.svg" />

        <ProfileCard name="Rahul"
          email="rahul@example.com"
          designation="Backend Developer"
          image="/profile.svg" />

        <ProfileCard name="Priya"
          email="priya@example.com"
          designation="UI Designer"
          image="/profile.svg" />
      </div>

      <h2>Task 2 - Product Cards (Props)</h2>
      <div className="cards">
        <ProductCard name="Laptop" price={50000}
          category="Electronics" image="/laptop.svg" />

        <ProductCard name="Headphones" price={1500}
          category="Electronics" image="/headphones.svg" />

        <ProductCard name="Watch" price={2000}
          category="Accessories" image="/watch.svg" />

        <ProductCard name="Mug" price={300}
          category="Home" image="/mug.svg" />
      </div>

      <h2>Task 3 - Counter (useState)</h2>
      <Counter />

      <h2>Task 4 - Live Text Preview (Event Handling and Controlled Inputs)</h2>
      <TextPreview />

      <h2>Task 5 - Show/Hide Password (Conditional Rendering)</h2>
      <Password />

      <h2>Task 6 - Student List (Lists and Keys)</h2>
      <StudentList />

      <h2>Task 7 - Digital Clock (useEffect)</h2>
      <DigitalClock />

      <h2>Task 8 - Theme Switcher (useContext)</h2>
      <ThemeSwitcher />
    </div>
  );
}

export default App; 