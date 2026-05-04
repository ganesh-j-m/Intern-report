import React from 'react'

import {BrowserRouter as Router,Routes,Route}, from "react-router-dom" ;
import  Dashboard from "./Pages/Admin/Dashboard"
import  from "module";
import Signup from './Pages/Auth/Signup'
import PrivateRoute from './Pages/Routes/PrivateRoute'
import Dashboard from './Pages/User/UserDashboard'
import ManegerTask from './Pages/Auth/Admin/ManegerTask'
import Mytask from './Pages/User/Mytask'

const App = () => {
  return (
    <div>
      <Router>
        <Routes>

          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/*Admin Routes  */}
          <Route element={<PrivateRoute allowedRoles={["admin"]} />} />
          <Route path='/admin/dashboard' element={<Dashboard />} />
          <Route path='/admin/tasks' element={<ManegerTask />} />
          <Route path='/admin/create-task' element={<CreateTask />} />
          <Route path='/admin/users' element={<ManegeUsers />} />

          {/*User Routes  */}
          <Route element={<PrivateRoute allowedRoles={["admin"]} />} />
          <Route path='/user/dashboard' element={<UserDashboard />} />
          <Route path='/user/tasks-details/:id' element={<ViewTaskDetails />} />
          


        </Routes>
      </Router>
    </div>
  );
};

export default App
