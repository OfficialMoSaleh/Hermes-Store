import { createBrowserRouter, Navigate, RouterProvider, useNavigate } from 'react-router-dom'
import Layout from './Components/Layout/Layout.jsx'
import Home from './Components/Home/Home.jsx'
import Cart from './Components/Cart/Cart.jsx'
import Products from './Components/Products/Products.jsx'
import Categories from './Components/Categories/Categories.jsx'
import Brands from './Components/Brands/Brands.jsx'
import Login from './Components/Login/Login.jsx'
import Register from './Components/Register/Register.jsx'
import Notfound from './Components/Notfound/Notfound.jsx'
import UserContextProvider from './Components/Context/UserContext.jsx';
import ProtectedRoute from './Components/ProtectedRoute/ProtectedRoute.jsx';
import ProductDetails from './Components/ProductDetails/ProductDetails.jsx';
import CartContextProvider from './Components/Context/CartContext.jsx';
import { Toaster } from 'react-hot-toast';
import CheckOut from './Components/checkOut/checkOut.jsx';
import AllOrders from './Components/AllOrders/AllOrders.jsx';
import BrandsItem from './Components/BrandsItem/BrandsItem.jsx';
import CategoriesItems from './Components/CategoriesItems/CategoriesItems.jsx';
import WishList from './Components/WishList/WishList.jsx';
import ForgetPassword from './Components/ForgetPassword/ForgetPassword.jsx';
import ResetPassword from './Components/ResetPassword/ResetPassword.jsx';
import Profile from './Components/Profile/Profile.jsx';

let routers = createBrowserRouter([
  {
    path: "",
    element: <Layout />,
    children: [
      // Public Routes (Accessible to everyone)
      { index: true, element: <Home /> },
      { path: "products", element: <Products /> },
      { path: "productdetails/:id", element: <ProductDetails /> },
      { path: "categories", element: <Categories /> },
      { path: "categoriesitems/:id", element: <CategoriesItems /> },
      { path: "brands", element: <Brands /> },
      { path: "brandsItem/:id", element: <BrandsItem /> },

      // Protected Routes (Require Authentication)
      {
        path: "cart",
        element: (
          <ProtectedRoute>
            <Cart />
          </ProtectedRoute>
        ),
      },
      {
        path: "wishlist",
        element: (
          <ProtectedRoute>
            <WishList />
          </ProtectedRoute>
        ),
      },
      {
        path: "profile",
        element: (
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        ),
      },
      {
        path: "checkout",
        element: (
          <ProtectedRoute>
            <CheckOut />
          </ProtectedRoute>
        ),
      },
      {
        path: "allorders",
        element: (
          <ProtectedRoute>
            <AllOrders />
          </ProtectedRoute>
        ),
      },

      // Auth & Static Routes
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
      { path: "forgetpassword", element: <ForgetPassword /> },
      { path: "resetpassword", element: <ResetPassword /> },
      { path: "*", element: <Notfound /> },
    ],
  },
]);




import LanguageContextProvider from "./Components/Context/LanguageContext.jsx";

function App() {
  return (
    <>
      <LanguageContextProvider>
        <CartContextProvider>
          <UserContextProvider>
            <RouterProvider router={routers} />
            <Toaster />
          </UserContextProvider>
        </CartContextProvider>
      </LanguageContextProvider>
    </>
  );
}

export default App;
