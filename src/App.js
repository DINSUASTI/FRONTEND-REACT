import BackendMessage from "./components/BackendMessage";
import GreetingForm from "./components/GreetingForm";

function App() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px", fontFamily: "Arial" }}>
      <h1>Frontend React consumiendo Spring Boot</h1>
      <BackendMessage />
      <GreetingForm />
    </div>
  );
}

export default App;