import { useState } from 'react';

interface MenuItem {
  name: string;
  price: string;
  description: string;
  image: string;
}

interface MenuCategory {
  name: string;
  items: MenuItem[];
}

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('Burgers');

  const menuData: MenuCategory[] = [
    {
      name: 'Burgers',
      items: [
        { name: 'The Patty Bae Burger', price: 'PKR 250', description: 'Chicken Patty with Garilic Mayo', image: 'https://plus.unsplash.com/premium_photo-1683734511898-8e445318eb2a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHppbmdlciUyMGJ1cmdlcnxlbnwwfHwwfHx8MA%3D%3D' },
        { name: 'Local Bae urger', price: 'PKR 300', description: 'Crispy chicken with Garlic Mayo', image: 'https://images.unsplash.com/photo-1513185158878-8d8c2a2a3da3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8emluZ2VyJTIwYnVyZ2VyfGVufDB8fDB8fHww' },
        { name: 'Dynamic Bae Burger', price: 'PKR 330', description: 'Thigh crumbled chicken with jalapeno sauce', image: 'https://images.unsplash.com/photo-1603197095324-7ecbc1a05689?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHppbmdlciUyMGJ1cmdlcnxlbnwwfHwwfHx8MA%3D%3D' },
        { name: 'Atomic Bae Burger', price: 'PKR 350', description: 'Thigh crumbled chicken with chipotle sauce', image: 'https://plus.unsplash.com/premium_photo-1675252369719-dd52bc69c3df?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjl8fHppbmdlciUyMGJ1cmdlcnxlbnwwfHwwfHx8MA%3D%3D' },
        { name: 'Nuclear Bae Burger', price: 'PKR 500', description: 'Thigh crumbled fillet with BBQ sauce & fried cheese Patty', image: 'https://images.unsplash.com/photo-1603197095324-7ecbc1a05689?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHppbmdlciUyMGJ1cmdlcnxlbnwwfHwwfHx8MA%3D%3D' },
        { name: 'Volcano Burger', price: 'PKR 500', description: 'Thigh crumbled chicken with chipotle sauce & cheeto cheese stick', image: 'https://plus.unsplash.com/premium_photo-1684534125391-9e01a39570d2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzV8fHppbmdlciUyMGJ1cmdlcnxlbnwwfHwwfHx8MA%3D%3D' },
        { name: 'Crispy Fillet Burger', price: 'PKR 400', description: 'Served with choce of sauce', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop' },
        { name: 'Red Bae Burger', price: 'PKR 450', description: 'Flaming fillet with chipotle sauce', image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&h=300&fit=crop' },
        { name: 'Stuff Chicken Burger', price: 'PKR 600', description: 'Crispy fillet with stuff cheese iceberg lettuce', image: 'https://images.unsplash.com/photo-1549611016-3a70d82b5040?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHppbmdlciUyMGJ1cmdlcnxlbnwwfHwwfHx8MA%3D%3D' },
        { name: 'Mighty Zinger Burger', price: 'PKR 600', description: 'Slice cheese, 4 pcs jalapeno slice choice of sauce iceberg lettuce', image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400&h=300&fit=crop' },
      ],
    },
    {
      name: 'Beef Burgers',
      items: [
        { name: 'American Cheese Beef Burger', price: 'PKR 550', description: 'Smashed patty with cheese sauce', image: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=400&h=300&fit=crop' },
        { name: 'Holy Cow Beef Burger', price: 'PKR 550', description: 'Smashed patty with BBQ sauce', image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=400&h=300&fit=crop' },
        { name: 'Melt Bae Beef Burger', price: 'PKR 600', description: 'Smashed patty with original sauce & topped with cheeto cheese stick ', image: 'https://images.unsplash.com/photo-1607013251379-e6eecfffe234?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YmVlZiUyMGJ1cmdlcnxlbnwwfHwwfHx8MA%3D%3D' },
        { name: 'Mushroom & Swiss Beef Burger', price: 'PKR 650', description: '2 grilled beef patties, mushroom sauce, iceberg lettuce ', image: 'https://images.unsplash.com/photo-1678110707493-8d05425137ac?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGJlZWYlMjBidXJnZXJ8ZW58MHx8MHx8fDA%3D' },
        { name: 'Jalapeno Chicken Grill Burger', price: 'PKR 550', description: '1 fried chicken fillet, onion, sautéed mushroom, sautéed jalapeno, iceberg lettuce ', image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400&h=300&fit=crop' },
      ],
    },
    {
      name: 'Sandwiches',
      items: [
        { name: 'Crispy Chicken Sandwich', price: 'PKR 400', description: 'Fried chicken strips in a soft bun with lettuce and mayo', image: 'https://images.unsplash.com/photo-1617199045294-8053ccfa6f61?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHNhbmR3aWNoZXN8ZW58MHx8MHx8fDA%3D' },
        { name: 'Chicken Cheese Sandwich', price: 'PKR 450', description: 'Crispy chicken, melted cheese, and crunchy veggies in a sandwich', image: 'https://images.unsplash.com/photo-1642694358592-e4df77878e6d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fHNhbmR3aWNoZXN8ZW58MHx8MHx8fDA%3D' },
        { name: 'Chipotle Sandwich', price: 'PKR 450', description: 'Spicy grilled chicken with chipotle sauce and cheese', image: 'https://images.unsplash.com/photo-1553909489-cd47e0907980?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHNhbmR3aWNoZXN8ZW58MHx8MHx8fDA%3D' },
        { name: 'Bae Special Khameera Sandwitch', price: 'PKR 550', description: 'Special Sauce cheese Chicken', image: 'https://images.unsplash.com/photo-1639744093483-86714cd62a3b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjd8fHNhbmR3aWNoZXN8ZW58MHx8MHx8fDA%3D' },
        { name: 'Bae Mexican Sandwitch', price: 'PKR 550', description: 'Peri Peri Sauce, Cheese, chicken, iceburg', image: 'https://plus.unsplash.com/premium_photo-1671559021713-85314a186d9e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzN8fHNhbmR3aWNoZXN8ZW58MHx8MHx8fDA%3D' },
      ],
    },
    {
      name: 'Wraps',
      items: [
        { name: 'Wrap Star Chicken', price: 'PKR 450', description: 'Grilled chicken fillets, fresh veggies, choice of sauce', image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&h=300&fit=crop' },
        { name: 'Wrap Star Beef', price: 'PKR 500', description: 'Grilled beef strips, lettuce, tomato, onions, and sauce', image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8V3JhcHN8ZW58MHx8MHx8fDA%3D' },
        { name: 'The Red Wrap', price: 'PKR 500', description: 'Flaming hot chicken with chipotle sauce and cheese', image: 'https://plus.unsplash.com/premium_photo-1664478294917-c11274b9ce79?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8V3JhcHN8ZW58MHx8MHx8fDA%3D' },
        { name: 'Crispy Zinger Wrap', price: 'PKR 450', description: ' Crispy chicken with choice of sauce', image: 'https://images.unsplash.com/photo-1584947897558-4ee278fbbddf?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fFdyYXBzfGVufDB8fDB8fHww' },
        { name: 'Peri Peri Grilled Wrap', price: 'PKR 550', description: 'Hot Peri Sauce', image: 'https://plus.unsplash.com/premium_photo-1678051305065-1cd54b84272e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fFdyYXBzfGVufDB8fDB8fHww' },
        { name: 'Behari Roll', price: 'PKR 350', description: 'Peri Peri Sauce, cheese, chicken, iceberg (lettuce)', image: 'https://images.unsplash.com/photo-1585238342107-49a3cdace47f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8V3JhcHN8ZW58MHx8MHx8fDA%3D' },
      ],
    },
    {
      name: 'Pasta',
      items: [
        { name: 'Bae Creamy Pasta', price: 'PKR 600', description: 'Penne pasta in creamy garlic-alfredo sauce with grilled chicken', image: 'https://images.unsplash.com/photo-1473093226795-af9932fe5856?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fFBhc3RhfGVufDB8fDB8fHww' },
        { name: 'Al Farado Pasta', price: 'PKR 600', description: ' White sauce with fettuccine pasta and grilled chicken fillet', image: 'https://endlessmarket.com/cdn/shop/files/EntreeLasagnaMeat-Photoroom_2ec2dc4a-0176-465c-810d-bd037f95feae.jpg?v=1745302935&width=1512' },
        { name: 'Crispy Pasta', price: 'PKR 450', description: ' Macroni Crispy Pasta Chicken cheese With Sauce', image: 'https://sc01.alicdn.com/kf/HTB1C_z4jYwTMeJjSszf760btFXaL/Custom-printing-logo-disposable-rectangular-takeaway-aluminum.png' },
      ],
    },
    {
      name: 'Pizzas',
      items: [
        { name: 'Super Dooper Pizza (Large)', price: 'PKR 799', description: 'Extra cheese, chicken, veggies and special herbs', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop' },
        { name: 'Pepperoni Pizza', price: 'PKR 699/1099', description: 'Classic pepperoni and mozzarella (Regular/Large)', image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop' },
        { name: 'Chicken Alfredo Pizza', price: 'PKR 850', description: 'Creamy Alfredo sauce topped with chicken and cheese', image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=400&h=300&fit=crop' },
        { name: 'Malai Boti Pizza', price: 'PKR 696', description: 'Inspired by classic Malai Boti toppings (special deal)', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop' },
      ],
    },
    {
      name: 'Fries & Sides',
      items: [
        { name: 'Loaded Fries', price: 'PKR 500', description: 'Crispy fries loaded with chicken, cheese, jalapeños, and special sauces', image: 'https://plus.unsplash.com/premium_photo-1683861800944-0ffaf3ef9b13?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8TG9hZGVkJTIwRnJpZXN8ZW58MHx8MHx8fDA%3D' },
        { name: 'Pizza Fries', price: 'PKR 500', description: 'Fries with chicken, cheese, olives, and jalapeños', image: 'https://images.unsplash.com/photo-1666304752980-678d5c35c911?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fFBpenphJTIwRnJpZXN8ZW58MHx8MHx8fDA%3D' },
        { name: 'Mad Fries', price: 'PKR 600', description: 'Extra cheesy and spicy fries with garlic sauce', image: 'https://images.unsplash.com/photo-1689151128603-4828c1c2838f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8bG9hZGVkJTIwRnJpZXN8ZW58MHx8MHx8fDA%3D' },
        { name: 'Eyes on Fries', price: 'PKR 300', description: 'Serves 1', image: 'https://plus.unsplash.com/premium_photo-1683121324474-83460636b0ed?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8RnJpZXN8ZW58MHx8MHx8fDA%3D' },
        { name: 'Hot Wings', price: 'PKR 400', description: 'Six spicy chicken wings with dip', image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=400&h=300&fit=crop' },
        { name: 'Cheeto Cheese Sticks', price: 'PKR 400', description: 'Crunchy cheese sticks coated in Cheetos, served with dip', image: 'https://images.unsplash.com/photo-1541599468348-e96984315621?w=400&h=300&fit=crop' },
        { name: 'Tender Sticks', price: 'PKR 350', description: 'Four chicken tenders with choice of sauce', image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=400&h=300&fit=crop' },
        { name: 'Hot Shots', price: 'PKR 300', description: 'Eight spicy chicken poppers with dip', image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=400&h=300&fit=crop' },
      ],
    },
    {
      name: 'Deals',
      items: [
        { name: 'Crispy Bae Combo', price: 'Special Price', description: '2 burgers + fries + drinks at a special price', image: 'https://images.unsplash.com/photo-1551782450-17144efb5723?w=400&h=300&fit=crop' },
        { name: 'Family Pizza Deal', price: 'Value Price', description: '2 large Super Dooper Pizzas + 4 wings', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop' },
        { name: 'Lunch Deal', price: 'Discounted', description: 'Burger + small fries + drink', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop' },
      ],
    },
  ];

  return (
    <section id="menu" className="py-20 bg-gradient-to-br from-gray-50 to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 animate-fade-in-up">
            Our <span className="text-orange-600">Menu</span>
          </h2>
          <div className="w-24 h-1 bg-orange-600 mx-auto mb-4 animate-scale-in stagger-1"></div>
          <p className="text-lg text-gray-600 animate-fade-in-up stagger-2">Discover our delicious offerings</p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12 animate-fade-in-up stagger-3">
          {menuData.map((category) => (
            <button
              key={category.name}
              onClick={() => setActiveCategory(category.name)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 hover-lift ${
                activeCategory === category.name
                  ? 'bg-orange-600 text-white shadow-lg transform scale-105 animate-pulse-glow'
                  : 'bg-white text-gray-700 hover:bg-orange-100 hover:text-orange-700'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuData
            .find((cat) => cat.name === activeCategory)
            ?.items.map((item, index) => (
              <div
                key={index}
                className={`bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 p-6 transform hover:-translate-y-2 hover-lift animate-fade-in-up`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="mb-4 overflow-hidden rounded-lg">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-48 object-cover rounded-lg transform hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-gray-800 flex-1">{item.name}</h3>
                  <span className="text-orange-600 font-bold text-lg ml-2 whitespace-nowrap">{item.price}</span>
                </div>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
}
