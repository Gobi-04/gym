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
  const [form, setForm] = useState({
  ...meal,
  time: formatMealTime(meal.time),
});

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
<select
  name="time"
  value={form.time || ""}
  onChange={handleChange}
>
  <option value="">Select Time</option>
  {[
    "06:00 AM", "06:30 AM",
    "07:00 AM", "07:30 AM",
    "08:00 AM", "08:30 AM",
    "09:00 AM", "09:30 AM",
    "10:00 AM", "10:30 AM",
    "11:00 AM", "11:30 AM",
    "12:00 PM", "12:30 PM",
    "01:00 PM", "01:30 PM",
    "02:00 PM", "02:30 PM",
    "03:00 PM", "03:30 PM",
    "04:00 PM", "04:30 PM",
    "05:00 PM", "05:30 PM",
    "06:00 PM", "06:30 PM",
    "07:00 PM", "07:30 PM",
    "08:00 PM", "08:30 PM",
    "09:00 PM"
  ].map((time) => (
    <option key={time} value={time}>
      {time}
    </option>
  ))}
</select>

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



// function AddMealModal({ onSave, onClose }) {
//   const [form, setForm] = useState({
//     type: "Breakfast",
//     time: "",
//     protein: "",
//     name: "",
//     portion: "",
//     image: "",
//   });

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   // Image upload function
//   const handleImageUpload = (e) => {
//     const file = e.target.files[0];

//     if (!file) return;

//     if (!file.type.startsWith("image/")) {
//       alert("Please select a valid image");
//       return;
//     }

//     if (file.size > 2 * 1024 * 1024) {
//       alert("Image size should be below 2MB");
//       return;
//     }

//     const reader = new FileReader();

//     reader.onloadend = () => {
//       setForm((prev) => ({
//         ...prev,
//         image: reader.result,
//       }));
//     };

//     reader.readAsDataURL(file);
//   };

//   return (
//     <div className="adiet-modal-backdrop" onClick={onClose}>
//       <div className="adiet-modal" onClick={(e) => e.stopPropagation()}>
//         <div className="adiet-modal-header">
//           <h3>Add New Meal</h3>
//           <button className="adiet-modal-close" onClick={onClose}>
//             <FiX />
//           </button>
//         </div>

//         <div className="adiet-modal-body">
//           <label>Meal Type</label>
//           <select name="type" value={form.type} onChange={handleChange}>
//             {MEAL_TYPES.map((t) => (
//               <option key={t}>{t}</option>
//             ))}
//           </select>

//           <label>Meal Name</label>
//           <input
//             name="name"
//             value={form.name}
//             onChange={handleChange}
//             placeholder="e.g. Chicken Rice Bowl"
//           />

//           <label>Time</label>
//           <input
//             name="time"
//             value={form.time}
//             onChange={handleChange}
//             placeholder="08:00 AM"
//           />

//           <label>Protein</label>
//           <input
//             name="protein"
//             value={form.protein}
//             onChange={handleChange}
//             placeholder="28g Protein"
//           />

//           <label>Portion / Description</label>
//           <textarea
//             name="portion"
//             value={form.portion}
//             onChange={handleChange}
//             rows={3}
//           />

//           <label>Upload Meal Image</label>
//           <input
//             type="file"
//             accept="image/*"
//             onChange={handleImageUpload}
//           />

//           {form.image && (
//             <img
//               src={form.image}
//               alt="Meal Preview"
//               className="adiet-img-preview"
//             />
//           )}
//         </div>

//         <div className="adiet-modal-footer">
//           <button className="adiet-btn-cancel" onClick={onClose}>
//             <FiX /> Cancel
//           </button>

//           <button
//             className="adiet-btn-save"
//             onClick={() => onSave(form)}
//           >
//             <FiCheck /> Add Meal
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }







const FOOD_NUTRITION = {
  // NON-VEGETARIAN
  "Egg White Spinach Omelette": { calories: 220, protein: 28, carbs: 15, fats: 7 },
  "Grilled Chicken Rice Bowl": { calories: 450, protein: 42, carbs: 48, fats: 8 },
  "Baked Fish with Broccoli": { calories: 320, protein: 35, carbs: 25, fats: 10 },
  "Scrambled Eggs with Toast": { calories: 350, protein: 24, carbs: 30, fats: 16 },
  "Chicken Salad Bowl": { calories: 300, protein: 38, carbs: 18, fats: 9 },
  "Chicken Vegetable Soup": { calories: 280, protein: 32, carbs: 25, fats: 7 },
  "Boiled Eggs and Oats": { calories: 380, protein: 25, carbs: 35, fats: 15 },
  "Grilled Fish with Rice": { calories: 420, protein: 40, carbs: 45, fats: 9 },
  "Chicken Stir Fry": { calories: 280, protein: 30, carbs: 15, fats: 10 },
  "Chicken Omelette": { calories: 320, protein: 26, carbs: 8, fats: 18 },
  "Chicken Brown Rice Bowl": { calories: 450, protein: 40, carbs: 48, fats: 9 },
  "Fish Curry with Roti": { calories: 430, protein: 32, carbs: 42, fats: 15 },
  "Egg and Vegetable Sandwich": { calories: 330, protein: 24, carbs: 35, fats: 11 },
  "Grilled Chicken Quinoa Bowl": { calories: 440, protein: 42, carbs: 40, fats: 10 },
  "Chicken Soup with Salad": { calories: 280, protein: 30, carbs: 18, fats: 9 },
  "Boiled Eggs with Oats": { calories: 380, protein: 25, carbs: 35, fats: 15 },
  "Fish Rice Bowl": { calories: 420, protein: 40, carbs: 45, fats: 9 },
  "Grilled Chicken Salad": { calories: 330, protein: 32, carbs: 15, fats: 14 },
  "Chicken Egg Sandwich": { calories: 390, protein: 26, carbs: 35, fats: 15 },
  "Homemade Chicken Rice": { calories: 450, protein: 40, carbs: 48, fats: 9 },
  "Steamed Fish and Vegetables": { calories: 280, protein: 30, carbs: 15, fats: 10 },

  // VEGETARIAN
  "Paneer Bhurji with Roti": { calories: 450, protein: 22, carbs: 40, fats: 20 },
  "Soya Chunks Rice Bowl": { calories: 400, protein: 28, carbs: 55, fats: 8 },
  "Tofu Vegetable Stir Fry": { calories: 280, protein: 20, carbs: 18, fats: 14 },
  "Greek Yogurt Oats Bowl": { calories: 320, protein: 20, carbs: 42, fats: 8 },
  "Paneer Brown Rice Bowl": { calories: 430, protein: 28, carbs: 45, fats: 16 },
  "Dal with Whole Wheat Roti": { calories: 350, protein: 22, carbs: 55, fats: 7 },
  "Moong Dal Chilla": { calories: 300, protein: 22, carbs: 35, fats: 8 },
  "Chickpea Salad Bowl": { calories: 320, protein: 25, carbs: 45, fats: 6 },
  "Tofu Brown Rice Bowl": { calories: 400, protein: 20, carbs: 48, fats: 12 },
  "Paneer Sandwich": { calories: 380, protein: 20, carbs: 35, fats: 16 },
  "Soya Vegetable Pulao": { calories: 400, protein: 28, carbs: 55, fats: 8 },
  "Palak Paneer with Roti": { calories: 420, protein: 22, carbs: 38, fats: 18 },
  "Oats and Greek Yogurt": { calories: 330, protein: 20, carbs: 40, fats: 10 },
  "Rajma Brown Rice Bowl": { calories: 420, protein: 26, carbs: 65, fats: 7 },
  "Paneer Vegetable Stir Fry": { calories: 350, protein: 22, carbs: 15, fats: 22 },
  "Besan Chilla with Curd": { calories: 320, protein: 22, carbs: 35, fats: 10 },
  "Soya Chunk Curry with Roti": { calories: 420, protein: 28, carbs: 50, fats: 10 },
  "Tofu Vegetable Soup": { calories: 250, protein: 20, carbs: 18, fats: 10 },
  "Paneer Oats Bowl": { calories: 380, protein: 22, carbs: 35, fats: 16 },
  "Chickpea Brown Rice Bowl": { calories: 420, protein: 26, carbs: 65, fats: 7 },
  "Dal Paneer with Roti": { calories: 430, protein: 22, carbs: 48, fats: 16 },
};



const formatMealTime = (time) => {
  if (!time) return "";

  if (/\b(AM|PM)\b/i.test(time)) {
    return time.toUpperCase();
  }

  const [hours, minutes] = time.split(":");
  const hour = Number(hours);

  if (!Number.isFinite(hour) || !minutes) return time;

  const period = hour >= 12 ? "PM" : "AM";
  const displayHour = hour % 12 || 12;

  return `${String(displayHour).padStart(2, "0")}:${minutes} ${period}`;
};






function AddMealModal({
  onSave,
  onClose,
  mealsData,
  initialGoal,
  initialDiet,
  initialDay,
}) {
  const [form, setForm] = useState({
    goal: initialGoal || "Fat Loss",
    diet: initialDiet || "Non-Vegetarian",
    day: initialDay || "Mon",
    type: "Breakfast",
    name: "",
    time: "",
    protein: "",
    portion: "",
    image: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "name" ? {} : {}),
    }));
  };

  const availableFoods = [
    ...new Set(
      Object.values(mealsData?.[form.goal]?.[form.diet] || {})
        .flat()
        .filter((meal) => meal.type === form.type)
        .map((meal) => meal.name)
    ),
  ];

  const selectedMeal = Object.values(
    mealsData?.[form.goal]?.[form.diet] || {}
  )
    .flat()
    .find(
      (meal) =>
        meal.name === form.name && meal.type === form.type
    );

  const nutrition = FOOD_NUTRITION[form.name];

  const handleImageUpload = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please upload an image file");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("Image size should be less than 2MB");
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

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name) {
      alert("Please select a food");
      return;
    }

    onSave({
      ...form,
      protein: selectedMeal?.protein || "",
      portion: form.portion || selectedMeal?.portion || "",
      time: form.time || selectedMeal?.time || "",
      image: form.image || selectedMeal?.image || "",
      calories: nutrition?.calories || 0,
      proteinGrams: nutrition?.protein || 0,
      carbs: nutrition?.carbs || 0,
      fats: nutrition?.fats || 0,
    });
  };

  return (
    <div className="adiet-modal-backdrop" onClick={onClose}>
  <div className="adiet-modal" onClick={(e) => e.stopPropagation()}>
    <div className="adiet-modal-header">
      <h3>Add New Meal</h3>
      <button
        type="button"
        className="adiet-modal-close"
        onClick={onClose}
      >
        <FiX />
      </button>
    </div>
        <form onSubmit={handleSubmit}>
           <div className="adiet-modal-body">

          <label>Fitness Goal</label>
          <select name="goal" value={form.goal} onChange={handleChange}>
            {FITNESS_GOALS.map((goal) => (
              <option key={goal} value={goal}>{goal}</option>
            ))}
          </select>

          <label>Diet Type</label>
          <select name="diet" value={form.diet} onChange={handleChange}>
            {DIET_TYPES.map((diet) => (
              <option key={diet} value={diet}>{diet}</option>
            ))}
          </select>

          <label>Day</label>
          <select name="day" value={form.day} onChange={handleChange}>
            {DAYS.map((day) => (
              <option key={day} value={day}>{day}</option>
            ))}
          </select>

          <label>Meal Type</label>
          <select name="type" value={form.type} onChange={handleChange}>
            {MEAL_TYPES.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>

          <label>Select Food</label>
          <select name="name" value={form.name} onChange={handleChange}>
            <option value="">Select Food</option>
            {availableFoods.map((food) => (
              <option key={food} value={food}>{food}</option>
            ))}
          </select>

          {form.name && (
            <>
              <h4 className="adiet-nutrition-title">
                Nutrition Information
              </h4>

              <div className="adiet-nutrition-grid">
                <div className="adiet-nutrition-card">
                  <span>Calories</span>
                  <strong>{nutrition ? `${nutrition.calories} kcal` : "Not available"}</strong>
                </div>

                <div className="adiet-nutrition-card">
                  <span>Protein</span>
                  <strong>{nutrition ? `${nutrition.protein}g` : "Not available"}</strong>
                </div>

                <div className="adiet-nutrition-card">
                  <span>Carbs</span>
                  <strong>{nutrition ? `${nutrition.carbs}g` : "Not available"}</strong>
                </div>

                <div className="adiet-nutrition-card">
                  <span>Fats</span>
                  <strong>{nutrition ? `${nutrition.fats}g` : "Not available"}</strong>
                </div>
              </div>
            </>
          )}

          
<label>Meal Time</label>
<select
  className="adiet-time-select"
  name="time"
  value={form.time || ""}
  onChange={handleChange}
>
  <option value="">Select Time</option>
  {Array.from({ length: 31 }, (_, i) => {
    const totalMinutes = 6 * 60 + i * 30;
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    const period = hours >= 12 ? "PM" : "AM";
    const displayHour = hours % 12 || 12;

    const time = `${String(displayHour).padStart(2, "0")}:${String(minutes).padStart(2, "0")} ${period}`;

    return (
      <option key={time} value={time}>
        {time}
      </option>
    );
  })}
</select>

          <label>Portion / Description</label>
          <textarea
            name="portion"
            value={form.portion}
            onChange={handleChange}
            placeholder="Enter portion details"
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
              alt="Meal preview"
              style={{
                width: "100px",
                height: "100px",
                objectFit: "cover",
                marginTop: "10px",
                borderRadius: "8px",
              }}
            />
          )}

          <div className="adiet-modal-actions">
            <button type="button" onClick={onClose}>Cancel</button>
            <button type="submit">Add Meal</button>
            </div>
          </div>
        </form>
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
    console.log(
    "Meal Time:",
    meals["Fat Loss"]["Non-Vegetarian"]["Mon"][0].time
  );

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
  // const handleAddSave = (form) => {
  //   const newMeal = {
  //     ...form,
  //     id: `custom-${Date.now()}`,
  //   };
  //   setMeals((prev) => {
  //     const copy = JSON.parse(JSON.stringify(prev));
  //     if (!copy[activeGoal]) copy[activeGoal] = {};
  //     if (!copy[activeGoal][activeDiet]) copy[activeGoal][activeDiet] = {};
  //     if (!copy[activeGoal][activeDiet][activeDay]) copy[activeGoal][activeDiet][activeDay] = [];
  //     copy[activeGoal][activeDiet][activeDay].push(newMeal);
  //     return copy;
  //   });
  //   setShowAddModal(false);
  //   showSaved("New meal added!");
  // };




const handleAddSave = (form) => {
  const { goal, diet, day, ...mealData } = form;

  const newMeal = {
    ...mealData,
    id: `custom-${Date.now()}`,
  };

  setMeals((prev) => {
    const copy = { ...prev };

    copy[goal] = {
      ...copy[goal],
      [diet]: {
        ...copy[goal]?.[diet],
        [day]: [
          ...(copy[goal]?.[diet]?.[day] || []),
          newMeal,
        ],
      },
    };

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
   <span className="adiet-meal-time">
  {formatMealTime(meal.time)}
</span>
    <span className="adiet-protein-badge">
      {FOOD_NUTRITION[meal.name]?.protein ?? "--"}g Protein
    </span>
  </div>

  <h3 className="adiet-meal-name">{meal.name}</h3>
  <p className="adiet-meal-portion">{meal.portion}</p>

  <div className="adiet-nutrition-info">
    <span>{FOOD_NUTRITION[meal.name]?.calories ?? "--"} kcal</span>
    <span>{FOOD_NUTRITION[meal.name]?.carbs ?? "--"}g Carbs</span>
    <span>{FOOD_NUTRITION[meal.name]?.fats ?? "--"}g Fats</span>
  </div>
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
    mealsData={meals}
    initialGoal={activeGoal}
    initialDiet={activeDiet}
    initialDay={activeDay}
  />
)}

    </div>
  );
}
