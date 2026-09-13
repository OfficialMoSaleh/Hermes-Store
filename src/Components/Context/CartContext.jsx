import React, { createContext, useEffect, useState, useCallback } from "react";
import axios from "axios";
import toast from "react-hot-toast";

export let CartContext = createContext();

export default function CartContextProvider({ children }) {
  let [cartItems, setCartItems] = useState(null);
  let [numOfCartItems, setNumOfCartItems] = useState(0);
  let [wishListDetails, setWishListDetails] = useState([]);
  let [wishlistCount, setWishlistCount] = useState(0);
  const [cartId, setCartId] = useState(null);

  const getHeaders = () => ({
    token: localStorage.getItem("userToken"),
  });

  const clearCartState = () => {
    setCartItems(null);
    setNumOfCartItems(0);
    setCartId(null);
    setWishListDetails([]);
    setWishlistCount(0);
  };

  // ===================== CartItems =======================
  const getCartItems = useCallback(async () => {
    const token = localStorage.getItem("userToken");
    if (!token) {
      clearCartState();
      return null;
    }
    try {
      let { data } = await axios.get(
        "https://ecommerce.routemisr.com/api/v1/cart",
        { headers: getHeaders() }
      );
      if (data?.status === "success") {
        setCartItems(data?.data);
        setNumOfCartItems(data?.numOfCartItems || data?.data?.products?.length || 0);
        setCartId(data?.data?._id || data?.cartId || null);
      }
      return data;
    } catch (error) {
      if (error?.response?.status === 404) {
        clearCartState();
      } else {
        console.error("Error fetching cart items:", error);
      }
      return null;
    }
  }, []);

  async function addToCart(productId) {
    const token = localStorage.getItem("userToken");
    if (!token) {
      toast.error("Please log in first to add products to your cart");
      return null;
    }
    try {
      let { data } = await axios.post(
        "https://ecommerce.routemisr.com/api/v1/cart",
        { productId },
        { headers: getHeaders() }
      );
      if (data?.status === "success") {
        setCartItems(data?.data);
        setNumOfCartItems(data?.numOfCartItems || data?.data?.products?.length || 0);
        setCartId(data?.data?._id || data?.cartId || null);
        toast.success(data?.message || "Product added to cart", {
          position: "top-center",
        });
      }
      return data;
    } catch (error) {
      console.error("Error adding to cart:", error);
      toast.error(error?.response?.data?.message || "Failed to add product to cart");
      return null;
    }
  }

  async function updateProductCount(productId, count) {
    try {
      let { data } = await axios.put(
        `https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
        { count },
        { headers: getHeaders() }
      );
      if (data?.status === "success") {
        setCartItems(data?.data);
        setNumOfCartItems(data?.numOfCartItems || data?.data?.products?.length || 0);
        setCartId(data?.data?._id || data?.cartId || null);
      }
      return data;
    } catch (error) {
      console.error("Error updating product count:", error);
      toast.error(error?.response?.data?.message || "Failed to update quantity");
      return null;
    }
  }

  async function deleteProductFromCart(productId) {
    try {
      let { data } = await axios.delete(
        `https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
        { headers: getHeaders() }
      );
      if (data?.status === "success") {
        setCartItems(data?.data);
        setNumOfCartItems(data?.numOfCartItems || data?.data?.products?.length || 0);
        setCartId(data?.data?._id || data?.cartId || null);
      }
      return data;
    } catch (error) {
      console.error("Error deleting item:", error);
      toast.error("Failed to remove item from cart");
      return null;
    }
  }

  async function removeCart() {
    try {
      let { data } = await axios.delete(
        "https://ecommerce.routemisr.com/api/v1/cart",
        { headers: getHeaders() }
      );
      clearCartState();
      return data;
    } catch (error) {
      console.error("Error clearing cart:", error);
      return null;
    }
  }

  // ===================== WishList =======================
  const getWishListItems = useCallback(async () => {
    const token = localStorage.getItem("userToken");
    if (!token) {
      setWishListDetails([]);
      setWishlistCount(0);
      return null;
    }
    try {
      let { data } = await axios.get(
        "https://ecommerce.routemisr.com/api/v1/wishlist",
        { headers: getHeaders() }
      );
      if (data?.status === "success") {
        setWishListDetails(data?.data || []);
        setWishlistCount(data?.count || data?.data?.length || 0);
      }
      return data;
    } catch (error) {
      console.error("Error fetching wishlist items:", error);
      return null;
    }
  }, []);

  async function addToWishList(productId) {
    const token = localStorage.getItem("userToken");
    if (!token) {
      toast.error("Please log in first to add items to your wishlist");
      return null;
    }
    try {
      let { data } = await axios.post(
        "https://ecommerce.routemisr.com/api/v1/wishlist",
        { productId },
        { headers: getHeaders() }
      );
      if (data?.status === "success") {
        toast.success(data?.message || "Item added to wishlist");
        setWishlistCount(data?.data?.length || wishlistCount + 1);
        await getWishListItems();
      }
      return data;
    } catch (error) {
      console.error("Error adding to wishlist:", error);
      toast.error(error?.response?.data?.message || "Failed to add to wishlist");
      return null;
    }
  }

  async function removeItemFromWishList(productId) {
    const token = localStorage.getItem("userToken");
    if (!token) {
      toast.error("Please log in first");
      return null;
    }
    try {
      let { data } = await axios.delete(
        `https://ecommerce.routemisr.com/api/v1/wishlist/${productId}`,
        { headers: getHeaders() }
      );
      if (data?.status === "success") {
        toast.success(data?.message || "Item removed from wishlist");
        setWishListDetails((prev) =>
          prev.filter((item) => (item._id || item.id || item) !== productId)
        );
        setWishlistCount(
          data?.data?.length !== undefined
            ? data.data.length
            : Math.max(0, wishlistCount - 1)
        );
        await getWishListItems();
      }
      return data;
    } catch (error) {
      console.error("Error removing item from wishlist:", error);
      toast.error(error?.response?.data?.message || "Failed to remove from wishlist");
      return null;
    }
  }

  const isInWishlist = (productId) => {
    if (!productId || !wishListDetails?.length) return false;
    return wishListDetails.some(
      (item) => (item?._id || item?.id || item) === productId
    );
  };

  // ===================== Orders & Payments =======================
  async function cashPayment(cId, shippingAddress) {
    const activeCartId = cId || cartId;
    if (!activeCartId) {
      toast.error("Cart not found. Please add products first.");
      return null;
    }
    try {
      let { data } = await axios.post(
        `https://ecommerce.routemisr.com/api/v1/orders/${activeCartId}`,
        { shippingAddress },
        { headers: getHeaders() }
      );
      if (data?.status === "success") {
        clearCartState();
      }
      return data;
    } catch (error) {
      console.error("Error creating cash order:", error);
      toast.error(error?.response?.data?.message || "Failed to create cash order");
      return null;
    }
  }

  async function onlinePayment(cId, shippingAddress) {
    const activeCartId = cId || cartId;
    if (!activeCartId) {
      toast.error("Cart not found. Please add products first.");
      return null;
    }
    try {
      const returnUrl = `${window.location.origin}/allorders`;
      let { data } = await axios.post(
        `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${activeCartId}?url=${encodeURIComponent(returnUrl)}`,
        { shippingAddress },
        { headers: getHeaders() }
      );
      return data;
    } catch (error) {
      console.error("Error creating online payment session:", error);
      toast.error(error?.response?.data?.message || "Failed to initiate online payment");
      return null;
    }
  }

  async function getUserOrders(userId) {
    try {
      let { data } = await axios.get(
        `https://ecommerce.routemisr.com/api/v1/orders/user/${userId}`
      );
      return data;
    } catch (error) {
      console.error("Error fetching user orders:", error);
      return null;
    }
  }

  useEffect(() => {
    if (localStorage.getItem("userToken")) {
      getCartItems();
      getWishListItems();
    } else {
      clearCartState();
    }
  }, [getCartItems, getWishListItems]);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        setCartItems,
        getCartItems,
        addToCart,
        updateProductCount,
        deleteProductFromCart,
        removeCart,
        clearCartState,
        getWishListItems,
        addToWishList,
        removeItemFromWishList,
        isInWishlist,
        wishListDetails,
        setWishListDetails,
        wishlistCount,
        setWishlistCount,
        numOfCartItems,
        setNumOfCartItems,
        cashPayment,
        onlinePayment,
        getUserOrders,
        cartId,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
