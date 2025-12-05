# React Star Rating Component

This project demonstrates a clean and interactive **React Star Rating System**
built using\
**State, reusable components, and FontAwesome star icons**.

## 🚀 Features

- 5-Star rating system\
- Hover + click interaction (select rating)\
- Dynamic selected rating display\
- Reusable `Rating` component\
- Clean UI using TailwindCSS\
- Fully responsive

------------------------------------------------------------------------

## 📸 Rating Preview

### Default (No Rating Selected)
![alt text](Task-4.jpg)

### After Selecting a Rating
![alt text](Task-4-1.jpg)

------------------------------------------------------------------------

## 📁 File Structure

/src
└── components
├── Product.jsx
└── Rating.jsx


------------------------------------------------------------------------

## 📦 Installation

```bash
npm install

------------------------------------------------------------------------

▶ Usage

Import the components into your React project:

import Product from "./components/Product";

function App() {
  return (
    <div>
      <Product />
    </div>
  );
}

export default App;

------------------------------------------------------------------------

🧠 How It Works

1️⃣ Rating State

The selected rating is stored in state inside Product.jsx:

const [rating, setRating] = useState(0);

2️⃣ Passing Rating to Child Component

rating and setRating are passed to the Rating component:

<Rating rating={rating} onRate={setRating} />

3️⃣ Star Rendering

Inside Rating.jsx, the stars are mapped:

{[1, 2, 3, 4, 5].map((star) => (
    <FaStar
        key={star}
        size={28}
        onClick={() => onRate(star)}
        className={star <= rating ? "text-yellow-400" : "text-gray-400"}
    />
))}

4️⃣ Star Color Logic

Stars turn yellow when selected, otherwise gray:

star <= rating ? "text-yellow-400" : "text-gray-400"

5️⃣ Display Selected Rating
<p>
  Selected Rating: <strong>{rating} ⭐</strong>
</p>

------------------------------------------------------------------------

📚 Description

This rating component is ideal for product reviews, feedback forms, UI demos, blogs, etc.
The Rating component is fully reusable and works with any parent component.

It's simple, clean, and easy to customize (colors, icons, size, number of stars).