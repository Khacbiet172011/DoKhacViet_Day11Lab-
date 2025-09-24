import React from 'react'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import dkvNavBar from './components/DkvNavBar'
import dkvHome from './pages/DkvHome'
import dkvAbout from './pages/DkvAbout'
import dkvContact from './pages/dkvContact'
import dkvProduct from './pages/DkvProduct'
import dkvProductDetail from './pages/dkvProductDetail'
import dkvNotFound from './pages/DkvNotFound'
import dkvUsers from './pages/DkvUsers'
import dkvUserAdd from './pages/DkvUserAdd'
import dkvUserEdit from './pages/DkvUserEdit'
import dkvCategories from './pages/dkvCategories'

export default function dkvApp() {
  return (
    <div className='container border'>
        <h1>React Route - Demo [Đỗ Khắc Việt]</h1>
        <hr/>
        <BrowserRouter>
            <dkvNavBar />
            <Routes>
                <Route path='/' element={<dkvHome />} />
                <Route path='/about' element = {<dkvAbout />} />
                <Route path='/contact' element = {<dkvContact />} />

                {/* Nested route  */}
                <Route path='/products' element = {<dkvProduct />} >
                  <Route path=":id" element = {<dkvProductDetail />} />
                </Route>

                <Route path='/users' element = {<dkvUsers />}> </Route>
                <Route path="/users/add" element = {<dkvUserAdd />} />
                <Route path="/users/edit/:id" element = {<dkvUserEdit />} />

                <Route path='/categories' element = {<dkvCategories />}> </Route>

                {/* 404 page  */}
                <Route path='*' element = {<dkvNotFound />} />
            </Routes>
        </BrowserRouter>
    </div>
  )
}
