import Todo from "./components/Todo";
import Notes from "./components/Notes";
import "./App.css";

export default function App() {
  return (
    <div className="app-container">
      <Todo />
      <Notes />
    </div>
  );
}
