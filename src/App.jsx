import Header from "./components/Header";
import StudentList from "./components/StudentList";
import Footer from "./components/Footer";
import students from "./data/students";

function App() {
  return (
    <>
      <Header />

      <main className="main-container">
        <div className="welcome-section">
          <span className="welcome-tag">ACADEMIC PORTAL</span>
          <h1>Discover Our <span>Students</span></h1>
          <p>
            A central place to explore student profiles and academic performance.
          </p>
        </div>

        <StudentList students={students} />
      </main>

      <Footer />
    </>
  );
}

export default App;