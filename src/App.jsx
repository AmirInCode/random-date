import Header from "./layout/Header"
import Navbar from "./layout/Navbar"
import AppRouter from "./routes/AppRouter"

function App() {

  return (
    <div
      className="min-h-screen bg-background">
      <div
        className="mx-auto max-w-120 px-4 pb-6 flex flex-col min-h-screen justify-between">

        <Header />
        <AppRouter />
        <Navbar />
      </div>

    </div>
  )
}

export default App
