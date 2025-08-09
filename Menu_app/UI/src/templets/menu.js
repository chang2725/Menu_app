import '../css/menu.css';
import React, { useEffect, useState } from 'react';
import background from '../css/img/bg_menu.jpg';
import Card from 'react-bootstrap/Card';
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';
import Rating from '@mui/material/Rating';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import Backdrop from '@mui/material/Backdrop';
import veg_non from '../css/img/non_veg.webp';
import veg from '../css/img/veg.png';
import { Grid } from '@mui/material';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import { useNavigate } from 'react-router-dom';
import Button from 'react-bootstrap/Button';
import Filter from './nav';
import Switch  from '@mui/material/Switch';
import FormControlLabel from '@mui/material/FormControlLabel';


function Menu() {
  const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '75%',
    border: '1px solid rgba(255, 255, 255, 0.18)',
    p: 2,
    background: 'rgba(243, 243, 245, 0.9)',
    boxShadow: '0 8px 32px 0 rgba(243, 243, 245, 0.25)',
    backdropFilter: 'blur(5px)',
    borderRadius: '10px',
  };

  const category = ['Pasta', 'Italian', 'Pizza', 'Salad', 'Vegan', 'Dessert', 'Appetizer', 'Indian', 'Vegetarian', 'Snack', 'Main Course', 'Rice', 'Seafood', 'Grill', 'Mexican', 'Soup', 'Japanese', 'Chinese', 'Drink', 'Cocktail', 'Lunch', 'British', 'Thai', 'Breakfast'];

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

  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [allergens, setAllergens] = useState([]);
  const [ingredients, setIngredients] = useState([]);
  const [quantities, setQuantities] = useState(() => {
    const savedQuantities = window.localStorage.getItem('FOR_OLD_ORDERS');
    return savedQuantities ? JSON.parse(savedQuantities) : {};
  });
  const [filteredDishes, setFilteredDishes] = useState(dish.menu); // Initialize with all dishes
  const [checked, setChecked] = React.useState(false);

  const handleChange = (event) => {
    const isChecked = event.target.checked;
    setChecked(isChecked);

    const updatedDishes = isChecked
      ? filteredDishes.filter(dish => dish.is_vegan) 
      : filteredDishes; 

      setFilteredDishes(updatedDishes);
  };
  const incrementQuantity = (id) => {
    setQuantities(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const decrementQuantity = (id) => {
    setQuantities(prev => ({ ...prev, [id]: Math.max((prev[id] || 0) - 1, 0) }));
  };

  const handleOpen = (id) => {
    setOpen(true);
    const menuItem = filteredDishes.find(item => item.id === id);
    if (menuItem) {
      setAllergens(menuItem.allergens);
      setIngredients(menuItem.ingredients);
    }
  };

  const handleClose = () => setOpen(false);

  const handleClick = () => {
    navigate('/orderlist', { state: { data: quantities } });
  };

  useEffect(() => {
    const savedQuantities = window.localStorage.getItem('FOR_OLD_ORDERS');
    if (savedQuantities) {
      setQuantities(JSON.parse(savedQuantities));
    }
    //setFilteredDishes(dish.menu); // Set initial filtered dishes here
  }, []);

  const handleButtonClick = (index) => {
    const selectedCategory = category[index];
    const newFilteredDishes = dish.menu.filter(item => item.category.includes(selectedCategory));
    setChecked(false)
    setFilteredDishes(newFilteredDishes);
  };

  useEffect(() => {
    window.localStorage.setItem('FOR_OLD_ORDERS', JSON.stringify(quantities));
  }, [quantities]);
  const handlelogoin = () => {
    navigate('/login');
  };
  return (
    <div className='menu' style={{
      backgroundImage: `url(${background})`,
      backgroundRepeat: 'no-repeat',
      backgroundSize: 'cover',
    }}>
      <Box className='Box' sx={{ flexGrow: 1 }}>
        <button onClick={handlelogoin}>
          <div className="logo" >
            <img src="/img/logo.png" alt="logo" width={'100rem'} />
          </div>
        </button>
        
      <FormControlLabel className='is_veg'
        control={
          <Switch
            checked={checked}
            onChange={handleChange}
            inputProps={{ 'aria-label': 'controlled' }}
          />
        }
        label="Pure Veg"
      />
      </Box>
      <br />
      <Filter onButtonClick={handleButtonClick} sx={{ flexGrow: 1, p: 3, mt: 6 }} />
      <br />
      <center>
        <Grid container spacing={2}>
          {filteredDishes.map(item => (
            <Grid item xs={12} sm={6} md={4} key={item.id}>
              <Card style={{ width: '80%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <Card.Img variant="top" src={item.image_url} height={"250px"} />
                <Card.Body style={{ flex: '1 1 auto', overflowY: 'auto' }}>
                  <Card.Title>
                    {item.is_vegan ? (
                      <img src={veg} alt="Vegan" width={20} style={{ margin: '3px' }} />
                    ) : (
                      <img src={veg_non} alt="Non-Vegan" width={20} style={{ margin: '3px' }} />
                    )}
                    {item.name}
                    <span className='price'> <CurrencyRupeeIcon /> {item.price} </span>
                  </Card.Title>
                  <Card.Text>
                    {item.description}
                    <br />
                    <Rating name="read-only" value={item.rating} readOnly />
                  </Card.Text>
                  <Grid container spacing={2}>
                    <Grid item xs={4}>
                      <Button onClick={() => handleOpen(item.id)}><ReceiptLongIcon /></Button>
                    </Grid>
                    <Grid item xs={8}>
                      <div style={{ display: 'flex', alignItems: 'center', marginTop: '10px' }}>
                        <Button variant="outlined" onClick={() => decrementQuantity(item.id)}>-</Button>
                        <Typography variant="body1" style={{ margin: '0 10px' }}>
                          {quantities[item.id] || 0}
                        </Typography>
                        <Button variant="outlined" onClick={() => incrementQuantity(item.id)}>+</Button>
                      </div>
                    </Grid>
                  </Grid>
                  <Modal
                    open={open}
                    onClose={handleClose}
                    aria-labelledby="modal-modal-title"
                    aria-describedby="modal-modal-description"
                    BackdropComponent={(props) => <Backdrop {...props} sx={{ backgroundColor: 'transparent' }} />}
                  >
                    <Box sx={style}>
                      <Typography id="modal-modal-title" variant="h6">Ingredients</Typography>
                      <Typography id="modal-modal-description" sx={{ mt: 2 }}>
                        <ul>
                          {ingredients.map((name, index) => <li key={index}>{name}</li>)}
                        </ul>
                      </Typography>
                      <Typography id="modal-modal-title" variant="h6">Allergens</Typography>
                      <ul>
                        {allergens.map((name, index) => <li key={index}>{name}</li>)}
                      </ul>
                    </Box>
                  </Modal>
                </Card.Body>
              </Card>
            </Grid>
          ))}
        </Grid>
        <Button variant="contained" className='addto' onClick={handleClick}>Buy / Add to Cart</Button>
      </center>
    </div>
  );
}

export default Menu;
