import{BrowserRoute,Routes,Route} from 'react-router-dom'

<BrowserRoute>
<Routes>
  <Route path="/" element={<Home/>}/>
  <Route path="/about" element={<About/>}/>
</Routes>
</BrowserRoute>