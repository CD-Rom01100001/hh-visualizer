import { nanoid } from "@reduxjs/toolkit"
import { Button } from "./components/ui/button"

function App() {

  console.log(nanoid())

  return (
    <>
      <Button>Push</Button>
    </>
  )
}

export default App
