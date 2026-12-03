import React, { useState } from "react";
import {
  FiUsers,
  FiEdit2,
  FiSave,
  FiPlus,
  FiTrash2,
  FiX,
  FiCheck,
  FiDroplet,
} from "react-icons/fi";

import monB from "../../assets/meals/monB.jpg";
import monL from "../../assets/meals/monL (2).jpg";
import monD from "../../assets/meals/monD.jpg";
import tueNB from "../../assets/meals/tueNB.jpg";
import tueNL from "../../assets/meals/tueNL.jpg";
import tueND from "../../assets/meals/tueND.jpg";
import wedNB from "../../assets/meals/wedNB.jpg";
import wedNL from "../../assets/meals/wedNL.jpg";
import wedND from "../../assets/meals/wedND.jpg";
import thuNB from "../../assets/meals/thuNB.jpg";
import thuNL from "../../assets/meals/thuNL.jpg";
import thuND from "../../assets/meals/thuND.jpg";
import friNB from "../../assets/meals/friNB.jpg";
import friNL from "../../assets/meals/friNL.jpg";
import friND from "../../assets/meals/friND.jpg";
import satNB from "../../assets/meals/satNB.jpg";
import satNL from "../../assets/meals/satNL.jpg";
import satND from "../../assets/meals/satND.jpg";
import sunNB from "../../assets/meals/sunNB.jpg";
import sunNL from "../../assets/meals/sunNL.jpg";
import sunND from "../../assets/meals/sunND.jpg";
import monVB from "../../assets/meals/monVB.jpg";
import monVL from "../../assets/meals/monVL.jpg";
import monLD from "../../assets/meals/monLD.jpg";
import tueVB from "../../assets/meals/tueVB.jpg";
import tueVL from "../../assets/meals/tueVL (2).jpg";
import tueVD from "../../assets/meals/tueVD.jpg";
import wedVB from "../../assets/meals/wedVB.jpg";
import wedVL from "../../assets/meals/wedVL.jpg";
import wedVD from "../../assets/meals/wedVD.jpg";
import thuVB from "../../assets/meals/thuVB.jpg";
import thuVL from "../../assets/meals/thuVL.jpg";
import thuVD from "../../assets/meals/thuVD.jpg";
import friVB from "../../assets/meals/friVB.jpg";
import friVL from "../../assets/meals/friVL.jpg";
import friVD from "../../assets/meals/friVD.jpg";
import satVB from "../../assets/meals/satVB.jpg";
import satVL from "../../assets/meals/satVL.jpg";
import satVD from "../../assets/meals/satVD.jpg";
import sunVB from "../../assets/meals/sunVB.jpg";
import sunVL from "../../assets/meals/sunVL.jpg";
import sunVD from "../../assets/meals/sunVD.jpg";
import "../../styles/AdminDiet.css";

/* ─────────────────────────────────────────────
   INITIAL DATA
───────────────────────────────────────────── */
const FITNESS_GOALS = ["Fat Loss", "Strength Training", "Muscle Building", "Weight Loss"];
const DIET_TYPES    = ["Non-Vegetarian", "Vegetarian"];
const DAYS          = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const MEAL_TYPES    = ["Breakfast", "Lunch", "Dinner", "Snack"];

const hydrationDefaults = {
  "Fat Loss": {
    "Non-Vegetarian": "3.5 – 4.0 Liters daily (500ml warm water upon waking + 500ml pre-workout with electrolytes).",
    Vegetarian:       "3.0 – 3.5 Liters daily (500ml warm water upon waking + coconut water post-workout).",
  },
  "Strength Training": {
    "Non-Vegetarian": "4.0 – 5.0 Liters daily (pre/intra/post-workout hydration with BCAA electrolytes).",
    Vegetarian:       "3.5 – 4.5 Liters daily (hydration with plant-based electrolytes and coconut water).",
  },
  "Muscle Building": {
    "Non-Vegetarian": "3.5 – 4.5 Liters daily (1 Liter pre-workout + 500ml with creatine post-workout).",
    Vegetarian:       "3.0 – 4.0 Liters daily (500ml warm water morning + 500ml lemon electrolyte post-workout).",
  },
  "Weight Loss": {
    "Non-Vegetarian": "3.0 – 4.0 Liters daily (500ml before every meal to reduce appetite).",
    Vegetarian:       "3.0 – 3.5 Liters daily (infused water with lemon & mint throughout the day).",
  },
};



const createWeeklyMeals = (prefix, weeklyData) =>
  Object.fromEntries(
    Object.entries(weeklyData).map(([day, meals]) => [
      day,
      meals.map(([type, time, protein, name, portion], index) => {
        let image = "";

        if (prefix === "fl-nv" && day === "Mon") {
          if (type === "Breakfast") image = monB;
          if (type === "Lunch") image = monL;
          if (type === "Dinner") image = monD;
        }
        if (prefix === "fl-nv" && day === "Tue") {
  if (type === "Breakfast") image = tueNB;
  if (type === "Lunch") image = tueNL;
  if (type === "Dinner") image = tueND;
}
if (prefix === "fl-nv" && day === "Wed") {
  if (type === "Breakfast") image = wedNB;
  if (type === "Lunch") image = wedNL;
  if (type === "Dinner") image = wedND;
}
if (prefix === "fl-nv" && day === "Thu") {
  if (type === "Breakfast") image = thuNB;
  if (type === "Lunch") image = thuNL;
  if (type === "Dinner") image = thuND;
}
if (prefix === "fl-nv" && day === "Fri") {
  if (type === "Breakfast") image = friNB;
  if (type === "Lunch") image = friNL;
  if (type === "Dinner") image = friND;
}
if (prefix === "fl-nv" && day === "Sat") {
  if (type === "Breakfast") image = satNB;
  if (type === "Lunch") image = satNL;
  if (type === "Dinner") image = satND;
}
if (prefix === "fl-nv" && day === "Sun") {
  if (type === "Breakfast") image = sunNB;
  if (type === "Lunch") image = sunNL;
  if (type === "Dinner") image = sunND;
}
if (prefix === "fl-v" && day === "Mon") {
  if (type === "Breakfast") image = monVB;
  if (type === "Lunch") image = monVL;
  if (type === "Dinner") image = monLD;
}
if (prefix === "fl-v" && day === "Tue") {
  if (type === "Breakfast") image = tueVB;
  if (type === "Lunch") image = tueVL;
  if (type === "Dinner") image = tueVD;
}
if (prefix === "fl-v" && day === "Wed") {
  if (type === "Breakfast") image = wedVB;
  if (type === "Lunch") image = wedVL;
  if (type === "Dinner") image = wedVD;
}
if (prefix === "fl-v" && day === "Thu") {
  if (type === "Breakfast") image = thuVB;
  if (type === "Lunch") image = thuVL;
  if (type === "Dinner") image = thuVD;
}
if (prefix === "fl-v" && day === "Fri") {
  if (type === "Breakfast") image = friVB;
  if (type === "Lunch") image = friVL;
  if (type === "Dinner") image = friVD;
}
if (prefix === "fl-v" && day === "Sat") {
  if (type === "Breakfast") image = satVB;
  if (type === "Lunch") image = satVL;
  if (type === "Dinner") image = satVD;
}
if (prefix === "fl-v" && day === "Sun") {
  if (type === "Breakfast") image = sunVB;
  if (type === "Lunch") image = sunVL;
  if (type === "Dinner") image = sunVD;
}
        return {
          id: `${prefix}-${day.toLowerCase()}-${index + 1}`,
          type,
          time,
          protein,
          name,
          portion,
          image,
        };
      }),
    ])
  );









const initialMeals = {
  "Fat Loss": {
    "Non-Vegetarian":  createWeeklyMeals("fl-nv",{
       Mon: [
      ["Breakfast", "08:00 AM", "28g Protein", "Egg White Spinach Omelette", "4 egg whites, 1 whole egg, spinach and 1 toast."],
      ["Lunch", "01:00 PM", "42g Protein", "Grilled Chicken Rice Bowl", "150g grilled chicken, 1 cup brown rice and vegetables."],
      ["Dinner", "07:30 PM", "35g Protein", "Baked Fish with Broccoli", "150g fish, broccoli and 1 small portion brown rice."],
    ],
      Tue: [
      ["Breakfast", "08:00 AM", "24g Protein", "Scrambled Eggs with Toast", "3 eggs, 2 whole wheat toast slices."],
      ["Lunch", "01:00 PM", "38g Protein", "Chicken Salad Bowl", "150g chicken, cucumber, tomato and mixed greens."],
      ["Dinner", "07:30 PM", "32g Protein", "Chicken Vegetable Soup", "120g chicken, mixed vegetables and 1 small roti."],
    ],
     Wed: [
      ["Breakfast", "08:00 AM", "25g Protein", "Boiled Eggs and Oats", "3 boiled eggs and 1 bowl oats."],
      ["Lunch", "01:00 PM", "40g Protein", "Grilled Fish with Rice", "150g grilled fish, 1 cup rice and vegetables."],
      ["Dinner", "07:30 PM", "30g Protein", "Chicken Stir Fry", "120g chicken and mixed vegetables."],
    ],
    Thu: [
      ["Breakfast", "08:00 AM", "26g Protein", "Chicken Omelette", "2 eggs, 80g shredded chicken and vegetables."],
      ["Lunch", "01:00 PM", "40g Protein", "Chicken Brown Rice Bowl", "150g chicken, brown rice and salad."],
      ["Dinner", "07:30 PM", "32g Protein", "Fish Curry with Roti", "150g fish curry and 2 small whole wheat rotis."],
    ],
    Fri: [
      ["Breakfast", "08:00 AM", "24g Protein", "Egg and Vegetable Sandwich", "2 eggs, whole wheat bread and vegetables."],
      ["Lunch", "01:00 PM", "42g Protein", "Grilled Chicken Quinoa Bowl", "150g chicken, quinoa and steamed vegetables."],
      ["Dinner", "07:30 PM", "30g Protein", "Chicken Soup with Salad", "120g chicken soup and fresh vegetable salad."],
    ],
    Sat: [
      ["Breakfast", "08:00 AM", "25g Protein", "Boiled Eggs with Oats", "3 eggs and 1 bowl oats."],
      ["Lunch", "01:00 PM", "40g Protein", "Fish Rice Bowl", "150g fish, 1 cup rice and vegetables."],
      ["Dinner", "07:30 PM", "32g Protein", "Grilled Chicken Salad", "150g grilled chicken and mixed salad."],
    ],
     Sun: [
      ["Breakfast", "08:00 AM", "26g Protein", "Chicken Egg Sandwich", "2 eggs, 80g chicken and whole wheat bread."],
      ["Lunch", "01:00 PM", "40g Protein", "Homemade Chicken Rice", "150g chicken, 1 cup rice and vegetables."],
      ["Dinner", "07:30 PM", "30g Protein", "Steamed Fish and Vegetables", "150g steamed fish and mixed vegetables."],
    ],
  }),
 Vegetarian: createWeeklyMeals("fl-v", {
    Mon: [
      ["Breakfast", "08:00 AM", "22g Protein", "Paneer Bhurji with Roti", "100g paneer and 2 whole wheat rotis."],
      ["Lunch", "01:00 PM", "28g Protein", "Soya Chunks Rice Bowl", "1 cup soya chunks, brown rice and vegetables."],
      ["Dinner", "07:30 PM", "20g Protein", "Tofu Vegetable Stir Fry", "150g tofu and mixed vegetables."],
    ],
    Tue: [
      ["Breakfast", "08:00 AM", "20g Protein", "Greek Yogurt Oats Bowl", "200g Greek yogurt, oats and chia seeds."],
      ["Lunch", "01:00 PM", "28g Protein", "Paneer Brown Rice Bowl", "100g paneer, brown rice and vegetables."],
      ["Dinner", "07:30 PM", "22g Protein", "Dal with Whole Wheat Roti", "1 cup dal and 2 whole wheat rotis."],
    ],
    Wed: [
      ["Breakfast", "08:00 AM", "22g Protein", "Moong Dal Chilla", "2 moong dal chillas with paneer filling."],
      ["Lunch", "01:00 PM", "25g Protein", "Chickpea Salad Bowl", "1 cup chickpeas, cucumber, tomato and curd."],
      ["Dinner", "07:30 PM", "20g Protein", "Tofu Brown Rice Bowl", "150g tofu, brown rice and vegetables."],
    ],
    Thu: [
      ["Breakfast", "08:00 AM", "20g Protein", "Paneer Sandwich", "100g paneer and 2 whole wheat bread slices."],
      ["Lunch", "01:00 PM", "28g Protein", "Soya Vegetable Pulao", "1 cup soya chunks, rice and vegetables."],
      ["Dinner", "07:30 PM", "22g Protein", "Palak Paneer with Roti", "100g paneer palak and 2 small rotis."],
    ],
    Fri: [
      ["Breakfast", "08:00 AM", "20g Protein", "Oats and Greek Yogurt", "Oats, 200g Greek yogurt and nuts."],
      ["Lunch", "01:00 PM", "26g Protein", "Rajma Brown Rice Bowl", "1 cup rajma, brown rice and salad."],
      ["Dinner", "07:30 PM", "22g Protein", "Paneer Vegetable Stir Fry", "120g paneer and mixed vegetables."],
    ],
    Sat: [
      ["Breakfast", "08:00 AM", "22g Protein", "Besan Chilla with Curd", "2 besan chillas and 1 bowl curd."],
      ["Lunch", "01:00 PM", "28g Protein", "Soya Chunk Curry with Roti", "1 cup soya chunks and 2 whole wheat rotis."],
      ["Dinner", "07:30 PM", "20g Protein", "Tofu Vegetable Soup", "150g tofu and mixed vegetable soup."],
    ],
    Sun: [
      ["Breakfast", "08:00 AM", "22g Protein", "Paneer Oats Bowl", "100g paneer, oats and vegetables."],
      ["Lunch", "01:00 PM", "26g Protein", "Chickpea Brown Rice Bowl", "1 cup chickpeas, brown rice and salad."],
      ["Dinner", "07:30 PM", "22g Protein", "Dal Paneer with Roti", "Dal, 80g paneer and 2 small rotis."],
    ],
  }),
  }
}
  
       
  
   


// Each food gets its own image URL based on its name
// const getFoodImage = (foodName) => {
//   const images = {
//     "Egg White & Spinach Omelette":
//       "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400",
//     "Grilled Chicken with Brown Rice":
//       "https://images.unsplash.com/photo-1547592180-85f173990554?w=400",
//     "Baked Salmon with Broccoli":
//       "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400",
//   };
//   return images[foodName] || "https://loremflickr.com/400/300/food";
// };

// const weeklyMenu = {
//   "Non-Vegetarian": {
//     Mon: [
//       ["Breakfast", "08:00 AM", "28g Protein", "Egg White & Spinach Omelette", "4 egg whites, 1 whole egg, spinach and 1 toast"],
//       ["Lunch", "01:00 PM", "42g Protein", "Grilled Chicken with Brown Rice", "150g grilled chicken, brown rice and vegetables"],
//       ["Dinner", "07:30 PM", "35g Protein", "Baked Salmon with Broccoli", "150g salmon and steamed broccoli"],
//     ],
//     Tue: [
//       ["Breakfast", "08:00 AM", "24g Protein", "Scrambled Eggs with Avocado Toast", "3 eggs, 1 toast and half avocado"],
//       ["Lunch", "01:00 PM", "38g Protein", "Tuna Salad Bowl", "150g tuna and mixed green vegetables"],
//       ["Dinner", "07:30 PM", "32g Protein", "Chicken Vegetable Soup", "150g chicken and mixed vegetables"],
//     ],
//     Wed: [
//       ["Breakfast", "08:00 AM", "30g Protein", "Boiled Eggs with Oats", "3 boiled eggs and 1 cup oats"],
//       ["Lunch", "01:00 PM", "40g Protein", "Chicken Breast with Quinoa", "150g chicken and 1 cup quinoa"],
//       ["Dinner", "07:30 PM", "34g Protein", "Grilled Fish with Vegetables", "150g grilled fish and vegetables"],
//     ],
//     Thu: [
//       ["Breakfast", "08:00 AM", "26g Protein", "Chicken Omelette", "2 eggs, 80g chicken and vegetables"],
//       ["Lunch", "01:00 PM", "42g Protein", "Chicken Rice Bowl", "150g chicken, rice and dal"],
//       ["Dinner", "07:30 PM", "32g Protein", "Egg Curry with Chapati", "3 eggs and 2 whole wheat chapatis"],
//     ],
//     Fri: [
//       ["Breakfast", "08:00 AM", "25g Protein", "Greek Yogurt with Eggs", "200g Greek yogurt and 2 boiled eggs"],
//       ["Lunch", "01:00 PM", "40g Protein", "Grilled Chicken Salad", "150g chicken and fresh salad"],
//       ["Dinner", "07:30 PM", "35g Protein", "Fish Curry with Brown Rice", "150g fish curry and brown rice"],
//     ],
//     Sat: [
//       ["Breakfast", "08:00 AM", "28g Protein", "Egg Sandwich", "3 eggs and 2 whole wheat bread slices"],
//       ["Lunch", "01:00 PM", "42g Protein", "Chicken Quinoa Bowl", "150g chicken, quinoa and vegetables"],
//       ["Dinner", "07:30 PM", "30g Protein", "Chicken Soup with Toast", "150g chicken soup and 1 toast"],
//     ],
//     Sun: [
//       ["Breakfast", "08:00 AM", "26g Protein", "Vegetable Egg Scramble", "3 eggs and mixed vegetables"],
//       ["Lunch", "01:00 PM", "40g Protein", "Homemade Chicken Biryani", "150g chicken and moderate rice portion"],
//       ["Dinner", "07:30 PM", "32g Protein", "Grilled Fish with Sweet Potato", "150g fish and 1 medium sweet potato"],
//     ],
//   },

//   Vegetarian: {
//     Mon: [
//       ["Breakfast", "08:00 AM", "22g Protein", "Paneer Bhurji with Roti", "100g paneer and 2 whole wheat rotis"],
//       ["Lunch", "01:00 PM", "28g Protein", "Soya Chunks Brown Rice Bowl", "1 cup soya chunks, brown rice and dal"],
//       ["Dinner", "07:30 PM", "20g Protein", "Tofu Vegetable Stir Fry", "150g tofu and mixed vegetables"],
//     ],
//     Tue: [
//       ["Breakfast", "08:00 AM", "20g Protein", "Oats with Greek Yogurt", "1 cup oats and 200g Greek yogurt"],
//       ["Lunch", "01:00 PM", "30g Protein", "Paneer Vegetable Rice", "100g paneer, rice and vegetables"],
//       ["Dinner", "07:30 PM", "22g Protein", "Dal with Whole Wheat Chapati", "1 cup dal and 2 chapatis"],
//     ],
//     Wed: [
//       ["Breakfast", "08:00 AM", "24g Protein", "Moong Dal Chilla", "2 moong dal chillas with paneer filling"],
//       ["Lunch", "01:00 PM", "28g Protein", "Chickpea Salad Bowl", "1 cup chickpeas and mixed vegetables"],
//       ["Dinner", "07:30 PM", "22g Protein", "Tofu Quinoa Bowl", "150g tofu and 1 cup quinoa"],
//     ],
//     Thu: [
//       ["Breakfast", "08:00 AM", "20g Protein", "Paneer Sandwich", "100g paneer and 2 whole wheat bread slices"],
//       ["Lunch", "01:00 PM", "30g Protein", "Soya Chunk Curry with Rice", "1 cup soya chunks and rice"],
//       ["Dinner", "07:30 PM", "22g Protein", "Vegetable Dal Khichdi", "1 cup dal and vegetable khichdi"],
//     ],
//     Fri: [
//       ["Breakfast", "08:00 AM", "22g Protein", "Greek Yogurt Fruit Bowl", "200g Greek yogurt, fruits and nuts"],
//       ["Lunch", "01:00 PM", "28g Protein", "Rajma Brown Rice Bowl", "1 cup rajma and brown rice"],
//       ["Dinner", "07:30 PM", "24g Protein", "Grilled Paneer with Vegetables", "120g paneer and vegetables"],
//     ],
//     Sat: [
//       ["Breakfast", "08:00 AM", "20g Protein", "Peanut Butter Banana Oats", "Oats, peanut butter and banana"],
//       ["Lunch", "01:00 PM", "30g Protein", "Paneer Peas Curry with Roti", "100g paneer, peas and 2 rotis"],
//       ["Dinner", "07:30 PM", "22g Protein", "Tofu Vegetable Soup", "150g tofu and vegetable soup"],
//     ],
//     Sun: [
//       ["Breakfast", "08:00 AM", "22g Protein", "Idli with Sambar and Sprouts", "3 idlis, sambar and sprouts"],
//       ["Lunch", "01:00 PM", "28g Protein", "Vegetable Soya Pulao", "Soya chunks, rice and vegetables"],
//       ["Dinner", "07:30 PM", "24g Protein", "Paneer Tikka with Salad", "120g paneer tikka and fresh salad"],
//     ],
//   },
// };

// Generate the initialMeals object automatically
// const initialMeals = Object.fromEntries(
//   FITNESS_GOALS.map((goal) => [
//     goal,
//     Object.fromEntries(
//       DIET_TYPES.map((diet) => [
//         diet,
//         Object.fromEntries(
//           DAYS.map((day) => [
//             day,
//             weeklyMenu[diet][day].map((meal, index) => ({
//               id: `${goal.toLowerCase().replaceAll(" ", "-")}-${diet === "Vegetarian" ? "v" : "nv"}-${day.toLowerCase()}-${index + 1}`,
//               type: meal[0],
//               time: meal[1],
//               protein: meal[2],
//               name: meal[3],
//               portion: `Portion: ${meal[4]}.`,
//               image: getFoodImage(meal[3]),
//             })),
//           ])
//         ),
//       ])
//     ),
//   ])
// );
/* ─────────────────────────────────────────────
   EDIT MEAL MODAL
───────────────────────────────────────────── */

function EditMealModal({ meal, onSave, onClose }) {
  const [form, setForm] = useState({ ...meal });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("Image size should be below 2MB");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setForm((prev) => ({
        ...prev,
        image: reader.result,
      }));
    };

    reader.readAsDataURL(file);
  };

  return (
    <div className="adiet-modal-backdrop" onClick={onClose}>
      <div
        className="adiet-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="adiet-modal-header">
          <h3>Edit {meal.type}</h3>

          <button
            className="adiet-modal-close"
            onClick={onClose}
          >
            <FiX />
          </button>
        </div>

        <div className="adiet-modal-body">
          <label>Meal Name</label>
          <input
            name="name"
            value={form.name || ""}
            onChange={handleChange}
          />

          <label>Time</label>
          <input
            name="time"
            value={form.time || ""}
            onChange={handleChange}
          />

          <label>Protein</label>
          <input
            name="protein"
            value={form.protein || ""}
            onChange={handleChange}
          />

          <label>Portion / Description</label>
          <textarea
            name="portion"
            value={form.portion || ""}
            onChange={handleChange}
            rows={3}
          />

          <label>Upload Meal Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
          />

          {form.image && (
            <img
              src={form.image}
              alt="Meal Preview"
              className="adiet-img-preview"
            />
          )}
        </div>

        <div className="adiet-modal-footer">
          <button
            className="adiet-btn-cancel"
            onClick={onClose}
          >
            <FiX /> Cancel
          </button>

          <button
            className="adiet-btn-save"
            onClick={() => onSave(form)}
          >
            <FiSave /> Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}


/* ─────────────────────────────────────────────
   ADD MEAL MODAL
───────────────────────────────────────────── */
// function AddMealModal({ onSave, onClose }) {
//   const [form, setForm] = useState({
//     type: "Breakfast", time: "", protein: "", name: "", portion: "", image: "",
//   });
//   const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });



// const handleImageUpload = (e) => {
//   const file = e.target.files[0];

//   if (!file) return;

//   if (!file.type.startsWith("image/")) {
//     alert("Please select a valid image");
//     return;
//   }

//   if (file.size > 2 * 1024 * 1024) {
//     alert("Image size should be below 2MB");
//     return;
//   }

//   const reader = new FileReader();

//   reader.onloadend = () => {
//     setForm((prev) => ({
//       ...prev,
//       image: reader.result,
//     }));
//   };

//   reader.readAsDataURL(file);
// };



function AddMealModal({ onSave, onClose }) {
  const [form, setForm] = useState({
    type: "Breakfast",
    time: "",
    protein: "",
    name: "",
    portion: "",
    image: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Image upload function
  const handleImageUpload = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("Image size should be below 2MB");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setForm((prev) => ({
        ...prev,
        image: reader.result,
      }));
    };

    reader.readAsDataURL(file);
  };

  return (
    <div className="adiet-modal-backdrop" onClick={onClose}>
      <div className="adiet-modal" onClick={(e) => e.stopPropagation()}>
        <div className="adiet-modal-header">
          <h3>Add New Meal</h3>
          <button className="adiet-modal-close" onClick={onClose}>
            <FiX />
          </button>
        </div>

        <div className="adiet-modal-body">
          <label>Meal Type</label>
          <select name="type" value={form.type} onChange={handleChange}>
            {MEAL_TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>

          <label>Meal Name</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="e.g. Chicken Rice Bowl"
          />

          <label>Time</label>
          <input
            name="time"
            value={form.time}
            onChange={handleChange}
            placeholder="08:00 AM"
          />

          <label>Protein</label>
          <input
            name="protein"
            value={form.protein}
            onChange={handleChange}
            placeholder="28g Protein"
          />

          <label>Portion / Description</label>
          <textarea
            name="portion"
            value={form.portion}
            onChange={handleChange}
            rows={3}
          />

          <label>Upload Meal Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
          />

          {form.image && (
            <img
              src={form.image}
              alt="Meal Preview"
              className="adiet-img-preview"
            />
          )}
        </div>

        <div className="adiet-modal-footer">
          <button className="adiet-btn-cancel" onClick={onClose}>
            <FiX /> Cancel
          </button>

          <button
            className="adiet-btn-save"
            onClick={() => onSave(form)}
          >
            <FiCheck /> Add Meal
          </button>
        </div>
      </div>
    </div>
  );
}














//   return (
//     <div className="adiet-modal-backdrop" onClick={onClose}>
//       <div className="adiet-modal" onClick={(e) => e.stopPropagation()}>
//         <div className="adiet-modal-header">
//           <h3>Add New Meal</h3>
//           <button className="adiet-modal-close" onClick={onClose}><FiX /></button>
//         </div>
//         <div className="adiet-modal-body">
//           <label>Meal Type</label>
//           <select name="type" value={form.type} onChange={handleChange}>
//             {MEAL_TYPES.map((t) => <option key={t}>{t}</option>)}
//           </select>
//           <label>Meal Name</label>
//           <input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Chicken Rice Bowl" />
//           <label>Time</label>
//           <input name="time" value={form.time} onChange={handleChange} placeholder="08:00 AM" />
//           <label>Protein</label>
//           <input name="protein" value={form.protein} onChange={handleChange} placeholder="28g Protein" />
//           <label>Portion / Description</label>
//           <textarea name="portion" value={form.portion} onChange={handleChange} rows={3} />
//           <label>Image URL</label>
//           <input name="image" value={form.image} onChange={handleChange} />
//           {form.image && <img src={form.image} alt="preview" className="adiet-img-preview" />}
//         </div>
        // <div className="adiet-modal-footer">
        //   <button className="adiet-btn-cancel" onClick={onClose}><FiX /> Cancel</button>
        //   <button className="adiet-btn-save" onClick={() => onSave(form)}><FiCheck /> Add Meal</button>
        // </div>
//       </div>
//     </div>
//   );
// }
// return(
//   <>

// <label>Upload Meal Image</label>

// <input
//   type="file"
//   accept="image/*"
//   onChange={handleImageUpload}
// />

// {form.image && (
//   <img
//     src={form.image}
//     alt="Meal Preview"
//     className="adiet-img-preview"
//   />
// )}

//   </>
// )
// }

/* ─────────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────────── */
export default function AdminDiet() {
  const [activeGoal, setActiveGoal]   = useState("Fat Loss");
  const [activeDiet, setActiveDiet]   = useState("Non-Vegetarian");
  const [activeDay,  setActiveDay]    = useState("Mon");
  const [meals, setMeals]             = useState(initialMeals);
  const [hydration, setHydration]     = useState(hydrationDefaults);
  const [hydrationEdit, setHydrationEdit] = useState(false);
  const [hydrationTemp, setHydrationTemp] = useState("");
  const [editingMeal, setEditingMeal] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [savedMsg, setSavedMsg]       = useState("");

  /* helpers */
  const currentMeals = () => {
    return meals?.[activeGoal]?.[activeDiet]?.[activeDay] || [];
  };

  const currentHydration = () =>
    hydration?.[activeGoal]?.[activeDiet] ||
    "3.0 – 3.5 Liters daily (500ml warm water upon waking).";

  const showSaved = (msg) => {
    setSavedMsg(msg);
    setTimeout(() => setSavedMsg(""), 2500);
  };

  /* edit meal */
  const handleEditSave = (updated) => {
    setMeals((prev) => {
      const copy = JSON.parse(JSON.stringify(prev));
      const list = copy[activeGoal]?.[activeDiet]?.[activeDay] || [];
      const idx  = list.findIndex((m) => m.id === updated.id);
      if (idx !== -1) list[idx] = updated;
      if (!copy[activeGoal]) copy[activeGoal] = {};
      if (!copy[activeGoal][activeDiet]) copy[activeGoal][activeDiet] = {};
      copy[activeGoal][activeDiet][activeDay] = list;
      return copy;
    });
    setEditingMeal(null);
    showSaved("Meal updated!");
  };

  /* add meal */
  const handleAddSave = (form) => {
    const newMeal = {
      ...form,
      id: `custom-${Date.now()}`,
    };
    setMeals((prev) => {
      const copy = JSON.parse(JSON.stringify(prev));
      if (!copy[activeGoal]) copy[activeGoal] = {};
      if (!copy[activeGoal][activeDiet]) copy[activeGoal][activeDiet] = {};
      if (!copy[activeGoal][activeDiet][activeDay]) copy[activeGoal][activeDiet][activeDay] = [];
      copy[activeGoal][activeDiet][activeDay].push(newMeal);
      return copy;
    });
    setShowAddModal(false);
    showSaved("New meal added!");
  };

  /* delete meal */
  const handleDelete = (id) => {
    setMeals((prev) => {
      const copy = JSON.parse(JSON.stringify(prev));
      const list = copy[activeGoal]?.[activeDiet]?.[activeDay] || [];
      copy[activeGoal][activeDiet][activeDay] = list.filter((m) => m.id !== id);
      return copy;
    });
    showSaved("Meal removed.");
  };

  /* save hydration */
  const handleSaveHydration = () => {
    setHydration((prev) => {
      const copy = JSON.parse(JSON.stringify(prev));
      if (!copy[activeGoal]) copy[activeGoal] = {};
      copy[activeGoal][activeDiet] = hydrationTemp;
      return copy;
    });
    setHydrationEdit(false);
    showSaved("Hydration saved!");
  };

  /* ─── RENDER ─── */
  return (
    <div className="adiet-root">

      {/* ── PAGE HEADER ── */}
      <div className="adiet-page-header">
        <div>
          <h1 className="adiet-page-title">Diet Plan Management</h1>
          <p className="adiet-page-sub">
            Personalize meals, portions, timing, protein targets, and hydration guidance by fitness goal and dietary preference.
          </p>
        </div>
        <button className="adiet-assign-btn">
          <FiUsers /> Assign Meal Plan to Members
        </button>
      </div>

      {/* ── FILTER ROW ── */}
      <div className="adiet-filter-card">
        <div className="adiet-filter-group">
          <span className="adiet-filter-label">Fitness Goal</span>
          <div className="adiet-filter-tabs">
            {FITNESS_GOALS.map((g) => (
              <button
                key={g}
                className={activeGoal === g ? "adiet-tab active" : "adiet-tab"}
                onClick={() => { setActiveGoal(g); setActiveDay("Mon"); }}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        <div className="adiet-filter-group">
          <span className="adiet-filter-label">Dietary Preference</span>
          <div className="adiet-filter-tabs">
            {DIET_TYPES.map((d) => (
              <button
                key={d}
                className={activeDiet === d ? "adiet-tab active" : "adiet-tab"}
                onClick={() => { setActiveDiet(d); setActiveDay("Mon"); }}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── DAY SELECTOR ── */}
      <div className="adiet-day-row">
        {DAYS.map((d) => (
          <button
            key={d}
            className={activeDay === d ? "adiet-day active" : "adiet-day"}
            onClick={() => setActiveDay(d)}
          >
            {d}
          </button>
        ))}
      </div>

      {/* ── HYDRATION RECOMMENDATION ── */}
      <div className="adiet-hydration-card">
        <div className="adiet-hydration-left">
          <span className="adiet-hydration-label">
            <FiDroplet className="adiet-drop-icon" />
            Hydration Recommendation ({activeGoal} · {activeDiet})
          </span>
          {hydrationEdit ? (
            <input
              className="adiet-hydration-input"
              value={hydrationTemp}
              onChange={(e) => setHydrationTemp(e.target.value)}
              autoFocus
            />
          ) : (
            <p className="adiet-hydration-text">{currentHydration()}</p>
          )}
        </div>
        {hydrationEdit ? (
          <div className="adiet-hydration-actions">
            <button className="adiet-btn-cancel sm" onClick={() => setHydrationEdit(false)}><FiX /></button>
            <button className="adiet-btn-save sm" onClick={handleSaveHydration}><FiSave /> Save Hydration</button>
          </div>
        ) : (
          <button
            className="adiet-hydration-edit-btn"
            onClick={() => { setHydrationEdit(true); setHydrationTemp(currentHydration()); }}
          >
            <FiEdit2 /> Edit
          </button>
        )}
      </div>

      {/* ── SUCCESS TOAST ── */}
      {savedMsg && (
        <div className="adiet-toast">
          <FiCheck /> {savedMsg}
        </div>
      )}

      {/* ── MEAL GRID ── */}
      {currentMeals().length === 0 ? (
        <div className="adiet-empty">
          <p>No meals added for {activeGoal} · {activeDiet} · {activeDay}.</p>
          <button className="adiet-add-first-btn" onClick={() => setShowAddModal(true)}>
            <FiPlus /> Add First Meal
          </button>
        </div>
      ) : (
        <div className="adiet-meal-grid">
          {currentMeals().map((meal, idx) => (
            <div className="adiet-meal-card" key={meal.id}>

              {/* Card Header */}
              <div className="adiet-meal-card-header">
                <span className="adiet-meal-num">{idx + 1}. {meal.type}</span>
                <div className="adiet-meal-actions">
                  <button className="adiet-edit-btn" onClick={() => setEditingMeal(meal)}>
                    <FiEdit2 /> Edit
                  </button>
                  <button className="adiet-delete-btn" onClick={() => handleDelete(meal.id)}>
                    <FiTrash2 />
                  </button>
                </div>
              </div>

              {/* Card Body */}
              <div className="adiet-meal-body">
                {meal.image && (
                  <img src={meal.image} alt={meal.name} className="adiet-meal-img" />
                )}
                <div className="adiet-meal-info">
                  <div className="adiet-meal-meta">
                    <span className="adiet-meal-time">{meal.time}</span>
                    <span className="adiet-protein-badge">{meal.protein}</span>
                  </div>
                  <h3 className="adiet-meal-name">{meal.name}</h3>
                  <p className="adiet-meal-portion">{meal.portion}</p>
                </div>
              </div>

            </div>
          ))}

          {/* Add Meal Card */}
          <div className="adiet-add-card" onClick={() => setShowAddModal(true)}>
            <FiPlus className="adiet-add-icon" />
            <span>Add Meal</span>
          </div>
        </div>
      )}

      {/* ── MODALS ── */}
      {editingMeal && (
        <EditMealModal
          meal={editingMeal}
          onSave={handleEditSave}
          onClose={() => setEditingMeal(null)}
        />
      )}
      {showAddModal && (
        <AddMealModal
          onSave={handleAddSave}
          onClose={() => setShowAddModal(false)}
        />
      )}

    </div>
  );
}
