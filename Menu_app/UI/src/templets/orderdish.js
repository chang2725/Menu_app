import React from 'react';
import { useLocation } from 'react-router-dom';
import background from '../css/img/bg_menu.jpg';
import '../css/orderdish.css'
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import axios from "axios";
import Button from 'react-bootstrap/Button';
import Paper from '@mui/material/Paper';
import { useState } from 'react';
import { Box, Typography } from '@mui/material';

function Order() {
  const location = useLocation();
  const data = location.state ? location.state.data : null;
  let total_cost = 0;
  let gst = 0;
  let bill_price = 0
  var dish = {
    "menu": [
      {
        "id": 1,
        "name": "Spaghetti Carbonara",
        "description": "Classic Italian pasta dish made with eggs, cheese, pancetta, and pepper.",
        "price": 12.99,
        "currency": "USD",
        "category": ["Pasta", "Italian"],
        "image_url": "/img/1.jpg",
        "ingredients": ["Spaghetti", "Eggs", "Pancetta", "Parmesan Cheese", "Black Pepper"],
        "allergens": ["Eggs", "Dairy"],
        "is_vegan": false,
        "is_gluten_free": false,
        "spice_level": 0,
        "preparation_time_minutes": 15,
        "available": true,
        "calories": 550,
        "rating": 4
      },
      {
        "id": 2,
        "name": "Margherita Pizza",
        "description": "Traditional Italian pizza topped with fresh tomatoes, mozzarella cheese, and basil.",
        "price": 10.50,
        "currency": "USD",
        "category": ["Pizza", "Italian"],
        "image_url": "/img/4.jpg",
        "ingredients": ["Pizza Dough", "Tomato Sauce", "Mozzarella", "Basil"],
        "allergens": ["Gluten", "Dairy"],
        "is_vegan": false,
        "is_gluten_free": false,
        "spice_level": 0,
        "preparation_time_minutes": 20,
        "available": true,
        "calories": 800,
        "rating": 5
      },
      {
        "id": 3,
        "name": "Vegan Buddha Bowl",
        "description": "A healthy and colorful mix of quinoa, roasted vegetables, avocado, and tahini sauce.",
        "price": 11.75,
        "currency": "USD",
        "category": ["Salad", "Vegan"],
        "image_url": "/img/2.jpg",
        "ingredients": ["Quinoa", "Roasted Vegetables", "Avocado", "Tahini Sauce", "Chickpeas"],
        "allergens": [],
        "is_vegan": true,
        "is_gluten_free": true,
        "spice_level": 1,
        "preparation_time_minutes": 10,
        "available": true,
        "calories": 450,
        "rating": 3
      },
      {
        "id": 4,
        "name": "Chocolate Lava Cake",
        "description": "A rich and decadent chocolate cake with a gooey molten center.",
        "price": 7.00,
        "currency": "USD",
        "category": ["Dessert"],
        "image_url": "/img/3.jpg",
        "ingredients": ["Dark Chocolate", "Butter", "Sugar", "Flour", "Eggs"],
        "allergens": ["Eggs", "Dairy", "Gluten"],
        "is_vegan": false,
        "is_gluten_free": false,
        "spice_level": 0,
        "preparation_time_minutes": 12,
        "available": true,
        "calories": 600,
        "rating": 4
      },
      {
        "id": 5,
        "name": "Paneer Tikka",
        "description": "Indian appetizer made with marinated paneer cubes grilled to perfection.",
        "price": 8.50,
        "currency": "USD",
        "category": ["Appetizer", "Indian", "Vegetarian"],
        "image_url": "/img/5.jpg",
        "ingredients": ["Paneer", "Yogurt", "Spices", "Bell Peppers", "Onions"],
        "allergens": ["Dairy"],
        "is_vegan": false,
        "is_gluten_free": true,
        "spice_level": 3,
        "preparation_time_minutes": 25,
        "available": true,
        "calories": 400,
        "rating": 4
      },
      {
        "id": 6,
        "name": "Samosa",
        "description": "Crispy Indian snack filled with spiced potatoes and peas.",
        "price": 4.00,
        "currency": "USD",
        "category": ["Snack", "Indian", "Vegetarian"],
        "image_url": "/img/6.jpg",
        "ingredients": ["Potatoes", "Peas", "Spices", "Flour"],
        "allergens": ["Gluten"],
        "is_vegan": true,
        "is_gluten_free": false,
        "spice_level": 2,
        "preparation_time_minutes": 15,
        "available": true,
        "calories": 300,
        "rating": 4
      },
      {
        "id": 7,
        "name": "Caesar Salad",
        "description": "Classic salad with romaine lettuce, croutons, parmesan cheese, and Caesar dressing.",
        "price": 9.50,
        "currency": "USD",
        "category": ["Salad"],
        "image_url": "/img/7.jpg",
        "ingredients": ["Romaine Lettuce", "Croutons", "Parmesan", "Caesar Dressing"],
        "allergens": ["Dairy", "Gluten"],
        "is_vegan": false,
        "is_gluten_free": false,
        "spice_level": 0,
        "preparation_time_minutes": 10,
        "available": true,
        "calories": 350,
        "rating": 5
      },
      {
        "id": 8,
        "name": "Chicken Biryani",
        "description": "Aromatic rice dish cooked with spices and marinated chicken.",
        "price": 12.00,
        "currency": "USD",
        "category": ["Main Course", "Indian", "Rice"],
        "image_url": "/img/8.jpg",
        "ingredients": ["Basmati Rice", "Chicken", "Spices", "Yogurt", "Onions"],
        "allergens": ["Dairy"],
        "is_vegan": false,
        "is_gluten_free": true,
        "spice_level": 4,
        "preparation_time_minutes": 30,
        "available": true,
        "calories": 700,
        "rating": 5
      },
      {
        "id": 9,
        "name": "Grilled Salmon",
        "description": "Fresh salmon fillet grilled to perfection with a side of vegetables.",
        "price": 15.00,
        "currency": "USD",
        "category": ["Main Course", "Seafood", "Grill"],
        "image_url": "/img/9.jpg",
        "ingredients": ["Salmon", "Olive Oil", "Lemon", "Garlic", "Vegetables"],
        "allergens": ["Seafood"],
        "is_vegan": false,
        "is_gluten_free": true,
        "spice_level": 1,
        "preparation_time_minutes": 20,
        "available": true,
        "calories": 450,
        "rating": 4
      },
      {
        "id": 10,
        "name": "Shrimp Tacos",
        "description": "Mexican-style tacos filled with spiced shrimp, avocado, and salsa.",
        "price": 10.00,
        "currency": "USD",
        "category": ["Main Course", "Mexican", "Seafood"],
        "image_url": "/img/10.jpg",
        "ingredients": ["Shrimp", "Tortilla", "Avocado", "Tomato Salsa", "Cabbage"],
        "allergens": ["Seafood", "Gluten"],
        "is_vegan": false,
        "is_gluten_free": false,
        "spice_level": 2,
        "preparation_time_minutes": 15,
        "available": true,
        "calories": 500,
        "rating": 4
      },
      {
        "id": 11,
        "name": "Miso Soup",
        "description": "Traditional Japanese soup made with miso paste, tofu, and seaweed.",
        "price": 5.00,
        "currency": "USD",
        "category": ["Soup", "Japanese"],
        "image_url": "/img/11.jpg",
        "ingredients": ["Miso Paste", "Tofu", "Seaweed", "Green Onions"],
        "allergens": ["Soy"],
        "is_vegan": true,
        "is_gluten_free": true,
        "spice_level": 0,
        "preparation_time_minutes": 10,
        "available": true,
        "calories": 100,
        "rating": 4
      },
      {
        "id": 12,
        "name": "Butter Chicken",
        "description": "Creamy Indian curry made with tender chicken pieces cooked in a rich tomato-based sauce.",
        "price": 13.50,
        "currency": "USD",
        "category": ["Main Course", "Indian"],
        "image_url": "/img/12.jpg",
        "ingredients": ["Chicken", "Tomato", "Cream", "Spices", "Butter"],
        "allergens": ["Dairy"],
        "is_vegan": false,
        "is_gluten_free": true,
        "spice_level": 3,
        "preparation_time_minutes": 30,
        "available": true,
        "calories": 600,
        "rating": 5
      },
      {
        "id": 13,
        "name": "Veggie Spring Rolls",
        "description": "Crispy spring rolls filled with mixed vegetables and served with a sweet chili sauce.",
        "price": 6.00,
        "currency": "USD",
        "category": ["Appetizer", "Vegetarian", "Chinese"],
        "image_url": "/img/13.jpg",
        "ingredients": ["Cabbage", "Carrots", "Bell Peppers", "Spring Roll Wrapper"],
        "allergens": ["Gluten"],
        "is_vegan": true,
        "is_gluten_free": false,
        "spice_level": 1,
        "preparation_time_minutes": 15,
        "available": true,
        "calories": 200,
        "rating": 4
      },
      {
        "id": 14,
        "name": "Margarita",
        "description": "Refreshing cocktail made with tequila, lime juice, and triple sec.",
        "price": 8.00,
        "currency": "USD",
        "category": ["Drink", "Cocktail"],
        "image_url": "/img/14.jpg",
        "ingredients": ["Tequila", "Lime Juice", "Triple Sec", "Salt"],
        "allergens": [],
        "is_vegan": true,
        "is_gluten_free": true,
        "spice_level": 0,
        "preparation_time_minutes": 5,
        "available": true,
        "calories": 200,
        "rating": 5
      },
      {
        "id": 15,
        "name": "Caprese Salad",
        "description": "Italian salad made with fresh tomatoes, mozzarella, basil, and olive oil.",
        "price": 9.00,
        "currency": "USD",
        "category": ["Salad", "Italian", "Vegetarian"],
        "image_url": "/img/15.jpg",
        "ingredients": ["Tomatoes", "Mozzarella", "Basil", "Olive Oil"],
        "allergens": ["Dairy"],
        "is_vegan": false,
        "is_gluten_free": true,
        "spice_level": 0,
        "preparation_time_minutes": 10,
        "available": true,
        "calories": 250,
        "rating": 5
      },
      {
        "id": 16,
        "name": "Chicken Caesar Wrap",
        "description": "Grilled chicken, romaine lettuce, and Caesar dressing wrapped in a tortilla.",
        "price": 11.00,
        "currency": "USD",
        "category": ["Main Course", "Lunch", "Snack"],
        "image_url": "/img/16.jpg",
        "ingredients": ["Chicken", "Romaine Lettuce", "Caesar Dressing", "Tortilla"],
        "allergens": ["Dairy", "Gluten"],
        "is_vegan": false,
        "is_gluten_free": false,
        "spice_level": 0,
        "preparation_time_minutes": 15,
        "available": true,
        "calories": 500,
        "rating": 4
      },
      {
        "id": 17,
        "name": "Fish and Chips",
        "description": "Crispy battered fish served with golden fries and tartar sauce.",
        "price": 12.00,
        "currency": "USD",
        "category": ["Main Course", "Seafood", "British"],
        "image_url": "/img/17.jpg",
        "ingredients": ["Fish Fillet", "Flour", "Potatoes", "Oil", "Lemon"],
        "allergens": ["Seafood", "Gluten"],
        "is_vegan": false,
        "is_gluten_free": false,
        "spice_level": 0,
        "preparation_time_minutes": 20,
        "available": true,
        "calories": 700,
        "rating": 4
      },
      {
        "id": 18,
        "name": "Beef Tacos",
        "description": "Mexican-style tacos filled with seasoned beef, cheese, and salsa.",
        "price": 9.00,
        "currency": "USD",
        "category": ["Main Course", "Mexican"],
        "image_url": "/img/18.jpg",
        "ingredients": ["Beef", "Tortilla", "Cheese", "Tomato Salsa", "Lettuce"],
        "allergens": ["Gluten", "Dairy"],
        "is_vegan": false,
        "is_gluten_free": false,
        "spice_level": 2,
        "preparation_time_minutes": 15,
        "available": true,
        "calories": 550,
        "rating": 4
      },
      {
        "id": 19,
        "name": "Thai Green Curry",
        "description": "Spicy and fragrant Thai curry made with coconut milk, vegetables, and chicken.",
        "price": 13.00,
        "currency": "USD",
        "category": ["Main Course", "Thai"],
        "image_url": "/img/19.jpg",
        "ingredients": ["Coconut Milk", "Chicken", "Green Curry Paste", "Vegetables"],
        "allergens": ["Coconut"],
        "is_vegan": false,
        "is_gluten_free": true,
        "spice_level": 4,
        "preparation_time_minutes": 25,
        "available": true,
        "calories": 600,
        "rating": 5
      },
      {
        "id": 20,
        "name": "Greek Yogurt Parfait",
        "description": "Layers of Greek yogurt, granola, and fresh berries.",
        "price": 6.00,
        "currency": "USD",
        "category": ["Dessert", "Breakfast"],
        "image_url": "/img/20.jpg",
        "ingredients": ["Greek Yogurt", "Granola", "Berries", "Honey"],
        "allergens": ["Dairy"],
        "is_vegan": false,
        "is_gluten_free": false,
        "spice_level": 0,
        "preparation_time_minutes": 5,
        "available": true,
        "calories": 300,
        "rating": 5
      }
    ]
  };
  const dishs = dish.menu
  const orderList = Object.entries(data).map(([id, qty]) => {
    const item = dishs.find((dishItem) => dishItem.id === parseInt(id));
    return {
      id: item.id,
      name: item.name,
      price: item.price,
      qty: qty,
      totalPrice: item.price * qty
    };
  });
  orderList.map(i => (
    total_cost += i.totalPrice
  ))
  gst = parseInt(total_cost * 0.18);
  bill_price = parseInt(total_cost + gst);
  const [displaydetails, setdisplaydetails] = useState([]);
  const initPay = (data) => {
    console.log("Payment Data:", data);  // Log the payment data for debugging

    const options = {
      key: "rzp_test_wXeis65sVjvtLj",
      amount: data.amount,
      currency: "INR",
      name: "temp",
      description: "Test",
      order_id: data.id, // Ensure this is not undefined
      handler: async (response) => {
        try {
          console.log("Razorpay Response:", response); // Log the response from Razorpay
          const verifyURL = "http://localhost:8080/api/payment/verify";
          const { data } = await axios.post(verifyURL, response);
          console.log("Verification Response:", data);
          if (data.status === 1) {
            setdisplaydetails(data);
            setCss({
              width: '75%',
              backgroundColor: "#32de84",
              display: 'block' // Initial state hidden
            })
            localStorage.removeItem('FOR_OLD_ORDERS');
          }
        } catch (error) {
          console.log(error);
        }
      },
      theme: {
        color: "#3399cc",
      },
    };
    const rzp1 = new window.Razorpay(options);
    rzp1.open();
  };

  const handlePay = async () => {
    try {
      const orderURL = "http://localhost:8080/api/payment/orders";
      const { data } = await axios.post(orderURL, { amount: bill_price });
      console.log("Backend Response:", data);  // Log the backend response
      initPay(data.data);
    } catch (error) {
      console.log(error);
    }
  };
  const [css, setCss] = useState({
    width: '75%',
    backgroundColor: "#32de84",
    display: 'none' // Initial state hidden
  });
  return (
    <div
      className='orderlist'
      style={{
        backgroundImage: `url(${background})`,
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
      }}
    >
      <h1>Order List</h1>
      <TableContainer className="TableContainer" >
        <Table aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell align="right">Price</TableCell>
              <TableCell align="right">Quantity</TableCell>
              <TableCell align="right">Total Price</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {orderList.map((row) => (
              <TableRow key={row.id}>
                <TableCell component="th" scope="row">
                  {row.name}
                </TableCell>
                <TableCell align="right">{row.price}</TableCell>
                <TableCell align="right">{row.qty}</TableCell>
                <TableCell align="right">{row.totalPrice}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <TableContainer className="TableContainer billpricetd">
        <Table>
          <TableBody>
            <TableRow>
              <TableCell>total_cost</TableCell>
              <TableCell>{total_cost}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>GST</TableCell>
              <TableCell>{gst}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>bill_price</TableCell>
              <TableCell>{bill_price}</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
      <br />
      <center>
        <h1>
          <Button variant="contained" className='addto' onClick={handlePay}>Buy / Add to Cart</Button>
        </h1>
      </center>


      <Paper
        elevation={3}
        sx={{
          padding: 3,
          maxWidth: 350,
          margin: 'auto',
          textAlign: 'center',
        }}
        style={css}
      >
        <Typography variant="h5" component="div" sx={{ marginBottom: 2 }}>
          {displaydetails.message}
        </Typography>
        <Typography variant="h6" component="div" sx={{ marginBottom: 1 }}>
          Order ID: <strong>{displaydetails.orderId}</strong>
        </Typography>
        <Box
          sx={{
            padding: 2,
            marginTop: 2,
            backgroundColor: '#ffffff',
            borderRadius: 1,
            boxShadow: 1,
          }}
        >
          <Typography variant="body1" component="p" sx={{ color: '#d32f2f' }}>
            Don't forget the order ID.
          </Typography>
        </Box>
      </Paper>
    </div>

  );
}

export default Order;
