import { BrowserRouter, Route, Routes } from "react-router-dom"
import { SignUp } from "./pages/Signup"
import { SignIn } from "./pages/SignIn"
import { Blog } from "./pages/Blog"
import { AllBlog } from "./pages/AllBlog"
import { CreateBlog } from "./pages/CreateBlog"

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/signup" element={<SignUp />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/blogs" element={<AllBlog />}/> 
          <Route path="/blogs/:id" element={<Blog />} />
          <Route path="/publish" element={<CreateBlog />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
