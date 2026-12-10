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



// const createWeeklyMeals = (prefix, weeklyData) =>
//   Object.fromEntries(
//     Object.entries(weeklyData).map(([day, meals]) => [
//       day,
//     meals.map(([type, time, calories, protein, carbs, fat, name, portion], index) => {
//         let image = "";

//         if (prefix === "fl-nv" && day === "Mon") {
//           if (type === "Breakfast") image = monB;
//           if (type === "Lunch") image = monL;
//           if (type === "Dinner") image = monD;
//         }
//         if (prefix === "fl-nv" && day === "Tue") {
//   if (type === "Breakfast") image = tueNB;
//   if (type === "Lunch") image = tueNL;
//   if (type === "Dinner") image = tueND;
// }
// if (prefix === "fl-nv" && day === "Wed") {
//   if (type === "Breakfast") image = wedNB;
//   if (type === "Lunch") image = wedNL;
//   if (type === "Dinner") image = wedND;
// }
// if (prefix === "fl-nv" && day === "Thu") {
//   if (type === "Breakfast") image = thuNB;
//   if (type === "Lunch") image = thuNL;
//   if (type === "Dinner") image = thuND;
// }
// if (prefix === "fl-nv" && day === "Fri") {
//   if (type === "Breakfast") image = friNB;
//   if (type === "Lunch") image = friNL;
//   if (type === "Dinner") image = friND;
// }
// if (prefix === "fl-nv" && day === "Sat") {
//   if (type === "Breakfast") image = satNB;
//   if (type === "Lunch") image = satNL;
//   if (type === "Dinner") image = satND;
// }
// if (prefix === "fl-nv" && day === "Sun") {
//   if (type === "Breakfast") image = sunNB;
//   if (type === "Lunch") image = sunNL;
//   if (type === "Dinner") image = sunND;
// }
// if (prefix === "fl-v" && day === "Mon") {
//   if (type === "Breakfast") image = monVB;
//   if (type === "Lunch") image = monVL;
//   if (type === "Dinner") image = monLD;
// }
// if (prefix === "fl-v" && day === "Tue") {
//   if (type === "Breakfast") image = tueVB;
//   if (type === "Lunch") image = tueVL;
//   if (type === "Dinner") image = tueVD;
// }
// if (prefix === "fl-v" && day === "Wed") {
//   if (type === "Breakfast") image = wedVB;
//   if (type === "Lunch") image = wedVL;
//   if (type === "Dinner") image = wedVD;
// }
// if (prefix === "fl-v" && day === "Thu") {
//   if (type === "Breakfast") image = thuVB;
//   if (type === "Lunch") image = thuVL;
//   if (type === "Dinner") image = thuVD;
// }
// if (prefix === "fl-v" && day === "Fri") {
//   if (type === "Breakfast") image = friVB;
//   if (type === "Lunch") image = friVL;
//   if (type === "Dinner") image = friVD;
// }
// if (prefix === "fl-v" && day === "Sat") {
//   if (type === "Breakfast") image = satVB;
//   if (type === "Lunch") image = satVL;
//   if (type === "Dinner") image = satVD;
// }
// if (prefix === "fl-v" && day === "Sun") {
//   if (type === "Breakfast") image = sunVB;
//   if (type === "Lunch") image = sunVL;
//   if (type === "Dinner") image = sunVD;
// }
//        return {
//   id: `${prefix}-${day.toLowerCase()}-${index + 1}`,
//   type,
//   time,
//   calories,
//   protein,
//   carbs,
//   fat,
//   name,
//   portion,
//   image,
// };
//       }),
//     ])
//   );


const createWeeklyMeals = (prefix, weeklyData) =>
  Object.fromEntries(
    Object.entries(weeklyData).map(([day, meals]) => [
      day,
      meals.map(([type, time, protein, name, portion], index) => {
        let image = "";

        // Fat Loss - Non-Vegetarian Images
        if (prefix === "fl-nv") {
          const images = {
            Mon: { Breakfast: monB, Lunch: monL, Dinner: monD },
            Tue: { Breakfast: tueNB, Lunch: tueNL, Dinner: tueND },
            Wed: { Breakfast: wedNB, Lunch: wedNL, Dinner: wedND },
            Thu: { Breakfast: thuNB, Lunch: thuNL, Dinner: thuND },
            Fri: { Breakfast: friNB, Lunch: friNL, Dinner: friND },
            Sat: { Breakfast: satNB, Lunch: satNL, Dinner: satND },
            Sun: { Breakfast: sunNB, Lunch: sunNL, Dinner: sunND },
          };

          image = images[day]?.[type] || "";
        }

        // Fat Loss - Vegetarian Images
        if (prefix === "fl-v") {
          const images = {
            Mon: { Breakfast: monVB, Lunch: monVL, Dinner: monLD },
            Tue: { Breakfast: tueVB, Lunch: tueVL, Dinner: tueVD },
            Wed: { Breakfast: wedVB, Lunch: wedVL, Dinner: wedVD },
            Thu: { Breakfast: thuVB, Lunch: thuVL, Dinner: thuVD },
            Fri: { Breakfast: friVB, Lunch: friVL, Dinner: friVD },
            Sat: { Breakfast: satVB, Lunch: satVL, Dinner: satVD },
            Sun: { Breakfast: sunVB, Lunch: sunVL, Dinner: sunVD },
          };

          image = images[day]?.[type] || "";
        }

        // Approximate nutrition estimates
        const proteinValue = parseInt(protein) || 20;
        const food = name.toLowerCase();

        let carbs =
          type === "Breakfast" ? 30 :
          type === "Lunch" ? 45 : 25;

        let fat =
          type === "Breakfast" ? 12 :
          type === "Lunch" ? 10 : 9;

        if (
          food.includes("rice") ||
          food.includes("pasta") ||
          food.includes("oats") ||
          food.includes("millet") ||
          food.includes("quinoa") ||
          food.includes("chapati") ||
          food.includes("bread") ||
          food.includes("potato") ||
          food.includes("paratha") ||
          food.includes("pulao") ||
          food.includes("dosa")
        ) {
          carbs += 10;
        }

        if (
          food.includes("paneer") ||
          food.includes("egg") ||
          food.includes("omelette") ||
          food.includes("stir fry")
        ) {
          fat += 5;
        }

        const calories = Math.round(
          proteinValue * 4 + carbs * 4 + fat * 9
        );

        return {
          id: `${prefix}-${day.toLowerCase()}-${index + 1}`,
          type,
          time,
          calories: `${calories} kcal`,
          protein,
          carbs: `${carbs}g Carbs`,
          fat: `${fat}g Fat`,
          name,
          portion,
          image,
        };
      }),
    ])
  );




const initialMeals = {
  "Fat Loss": {
    "Non-Vegetarian": createWeeklyMeals("fl-nv", {
      Mon: [
        ["Breakfast", "08:00 AM", "28g Protein", "Egg White Spinach Omelette", "4 egg whites, 1 whole egg, spinach and 1 toast."],
        ["Lunch", "01:00 PM", "42g Protein", "Grilled Chicken Rice Bowl", "150g grilled chicken, brown rice and vegetables."],
        ["Dinner", "07:30 PM", "35g Protein", "Baked Fish with Broccoli", "150g fish, broccoli and brown rice."]
      ],
      Tue: [
        ["Breakfast", "08:00 AM", "25g Protein", "Boiled Eggs and Oats", "3 boiled eggs and 1/2 cup oats."],
        ["Lunch", "01:00 PM", "40g Protein", "Chicken Quinoa Bowl", "150g chicken, quinoa and mixed vegetables."],
        ["Dinner", "07:30 PM", "32g Protein", "Grilled Fish Salad", "150g grilled fish with fresh vegetables."]
      ],
      Wed: [
        ["Breakfast", "08:00 AM", "26g Protein", "Chicken Egg Sandwich", "Whole wheat bread, egg and shredded chicken."],
        ["Lunch", "01:00 PM", "42g Protein", "Chicken Brown Rice", "150g chicken, brown rice and cucumber."],
        ["Dinner", "07:30 PM", "30g Protein", "Chicken Vegetable Soup", "Chicken pieces with mixed vegetable soup."]
      ],
      Thu: [
        ["Breakfast", "08:00 AM", "24g Protein", "Masala Egg Omelette", "3 eggs with onion, tomato and whole wheat toast."],
        ["Lunch", "01:00 PM", "40g Protein", "Grilled Fish Rice", "150g grilled fish, rice and vegetables."],
        ["Dinner", "07:30 PM", "32g Protein", "Chicken Salad Bowl", "150g chicken with lettuce and vegetables."]
      ],
      Fri: [
        ["Breakfast", "08:00 AM", "27g Protein", "Egg Oats Pancake", "Eggs, oats and a little curd."],
        ["Lunch", "01:00 PM", "42g Protein", "Chicken Millet Bowl", "150g chicken with cooked millet and vegetables."],
        ["Dinner", "07:30 PM", "30g Protein", "Steamed Fish Plate", "150g steamed fish with broccoli."]
      ],
      Sat: [
        ["Breakfast", "08:00 AM", "25g Protein", "Boiled Egg Toast", "3 boiled eggs and whole wheat toast."],
        ["Lunch", "01:00 PM", "40g Protein", "Chicken Vegetable Bowl", "150g chicken with vegetables and brown rice."],
        ["Dinner", "07:30 PM", "32g Protein", "Fish Soup", "150g fish with mixed vegetable soup."]
      ],
      Sun: [
        ["Breakfast", "08:00 AM", "26g Protein", "Chicken Omelette", "2 eggs with shredded chicken and vegetables."],
        ["Lunch", "01:00 PM", "42g Protein", "Grilled Chicken Plate", "150g grilled chicken, rice and salad."],
        ["Dinner", "07:30 PM", "30g Protein", "Baked Fish with Vegetables", "150g baked fish and steamed vegetables."]
      ]
    }),

    "Vegetarian": createWeeklyMeals("fl-v", {
      Mon: [
        ["Breakfast", "08:00 AM", "22g Protein", "Paneer Bhurji", "100g paneer with vegetables and 1 roti."],
        ["Lunch", "01:00 PM", "28g Protein", "Soya Chunks Rice Bowl", "Soya chunks, brown rice and vegetables."],
        ["Dinner", "07:30 PM", "20g Protein", "Tofu Vegetable Stir Fry", "150g tofu and mixed vegetables."]
      ],
      Tue: [
        ["Breakfast", "08:00 AM", "20g Protein", "Moong Dal Chilla", "2 moong dal chillas with curd."],
        ["Lunch", "01:00 PM", "27g Protein", "Chickpea Salad Bowl", "Chickpeas, cucumber, tomato and curd."],
        ["Dinner", "07:30 PM", "22g Protein", "Paneer Vegetable Bowl", "100g paneer with steamed vegetables."]
      ],
      Wed: [
        ["Breakfast", "08:00 AM", "21g Protein", "Paneer Oats Bowl", "Oats, paneer and low-fat milk."],
        ["Lunch", "01:00 PM", "28g Protein", "Rajma Brown Rice", "Rajma curry, brown rice and salad."],
        ["Dinner", "07:30 PM", "20g Protein", "Tofu Chapati", "Tofu curry with 2 whole wheat chapatis."]
      ],
      Thu: [
        ["Breakfast", "08:00 AM", "22g Protein", "Paneer Sandwich", "Whole wheat bread with paneer filling."],
        ["Lunch", "01:00 PM", "26g Protein", "Soya Vegetable Pulao", "Soya chunks, rice and mixed vegetables."],
        ["Dinner", "07:30 PM", "20g Protein", "Dal Vegetable Soup", "Mixed dal soup with vegetables."]
      ],
      Fri: [
        ["Breakfast", "08:00 AM", "20g Protein", "Besan Chilla", "2 besan chillas with curd."],
        ["Lunch", "01:00 PM", "28g Protein", "Paneer Rice Bowl", "100g paneer with rice and vegetables."],
        ["Dinner", "07:30 PM", "21g Protein", "Tofu Stir Fry", "150g tofu with broccoli and carrots."]
      ],
      Sat: [
        ["Breakfast", "08:00 AM", "22g Protein", "Sprouts Paneer Bowl", "Mixed sprouts and paneer."],
        ["Lunch", "01:00 PM", "27g Protein", "Chickpea Chapati", "Chickpea curry with 2 chapatis."],
        ["Dinner", "07:30 PM", "20g Protein", "Vegetable Dal Khichdi", "Moong dal, rice and vegetables."]
      ],
      Sun: [
        ["Breakfast", "08:00 AM", "21g Protein", "Paneer Oats Chilla", "Oats, paneer and vegetables."],
        ["Lunch", "01:00 PM", "28g Protein", "Soya Curry Rice", "Soya chunks curry with brown rice."],
        ["Dinner", "07:30 PM", "20g Protein", "Tofu Vegetable Soup", "Tofu with mixed vegetable soup."]
      ]
    })
  },

  "Strength Training": {
    "Non-Vegetarian": createWeeklyMeals("st-nv", {
      Mon: [
        ["Breakfast", "08:00 AM", "35g Protein", "Chicken Egg Omelette", "3 eggs and 100g chicken."],
        ["Lunch", "01:00 PM", "45g Protein", "Grilled Chicken Rice Bowl", "180g chicken, rice and vegetables."],
        ["Dinner", "07:30 PM", "40g Protein", "Fish Sweet Potato Plate", "180g fish with sweet potato."]
      ],
      Tue: [
        ["Breakfast", "08:00 AM", "32g Protein", "Egg Chicken Sandwich", "Eggs, chicken and whole wheat bread."],
        ["Lunch", "01:00 PM", "45g Protein", "Chicken Millet Bowl", "180g chicken with millet and vegetables."],
        ["Dinner", "07:30 PM", "38g Protein", "Grilled Fish Rice", "180g fish with rice and salad."]
      ],
      Wed: [
        ["Breakfast", "08:00 AM", "34g Protein", "Boiled Eggs and Oats", "4 eggs and oats."],
        ["Lunch", "01:00 PM", "46g Protein", "Chicken Pasta Bowl", "180g chicken with whole wheat pasta."],
        ["Dinner", "07:30 PM", "40g Protein", "Chicken Chapati", "180g chicken curry with 2 chapatis."]
      ],
      Thu: [
        ["Breakfast", "08:00 AM", "33g Protein", "Chicken Egg Wrap", "Chicken, egg and whole wheat wrap."],
        ["Lunch", "01:00 PM", "45g Protein", "Fish Brown Rice Bowl", "180g fish with brown rice."],
        ["Dinner", "07:30 PM", "38g Protein", "Chicken Vegetable Stir Fry", "180g chicken and mixed vegetables."]
      ],
      Fri: [
        ["Breakfast", "08:00 AM", "35g Protein", "Egg Paneer Toast", "3 eggs, paneer and whole wheat toast."],
        ["Lunch", "01:00 PM", "46g Protein", "Grilled Chicken Quinoa", "180g chicken with quinoa."],
        ["Dinner", "07:30 PM", "40g Protein", "Fish Potato Plate", "180g fish with boiled potatoes."]
      ],
      Sat: [
        ["Breakfast", "08:00 AM", "32g Protein", "Chicken Oats Bowl", "Chicken pieces with oats."],
        ["Lunch", "01:00 PM", "45g Protein", "Chicken Rice Plate", "180g chicken, rice and vegetables."],
        ["Dinner", "07:30 PM", "38g Protein", "Egg Chicken Curry", "Chicken curry, eggs and chapati."]
      ],
      Sun: [
        ["Breakfast", "08:00 AM", "34g Protein", "Masala Egg Chicken Bowl", "Eggs, chicken and vegetables."],
        ["Lunch", "01:00 PM", "46g Protein", "Fish Rice Bowl", "180g fish with rice and vegetables."],
        ["Dinner", "07:30 PM", "40g Protein", "Grilled Chicken Salad", "180g chicken with salad and potatoes."]
      ]
    }),

    "Vegetarian": createWeeklyMeals("st-v", {
      Mon: [
        ["Breakfast", "08:00 AM", "28g Protein", "Paneer Oats Bowl", "100g paneer and oats."],
        ["Lunch", "01:00 PM", "30g Protein", "Soya Rice Bowl", "Soya chunks, rice and vegetables."],
        ["Dinner", "07:30 PM", "25g Protein", "Tofu Paneer Stir Fry", "Tofu, paneer and vegetables."]
      ],
      Tue: [
        ["Breakfast", "08:00 AM", "27g Protein", "Paneer Sandwich", "Paneer filling with whole wheat bread."],
        ["Lunch", "01:00 PM", "30g Protein", "Rajma Rice Bowl", "Rajma curry with rice and curd."],
        ["Dinner", "07:30 PM", "26g Protein", "Soya Chapati", "Soya curry with 2 chapatis."]
      ],
      Wed: [
        ["Breakfast", "08:00 AM", "28g Protein", "Moong Dal Paneer Chilla", "Moong dal chilla with paneer filling."],
        ["Lunch", "01:00 PM", "32g Protein", "Tofu Brown Rice", "Tofu, brown rice and vegetables."],
        ["Dinner", "07:30 PM", "25g Protein", "Paneer Vegetable Curry", "Paneer curry with chapati."]
      ],
      Thu: [
        ["Breakfast", "08:00 AM", "27g Protein", "Soya Oats Upma", "Soya chunks, oats and vegetables."],
        ["Lunch", "01:00 PM", "30g Protein", "Chickpea Paneer Bowl", "Chickpeas, paneer and vegetables."],
        ["Dinner", "07:30 PM", "26g Protein", "Tofu Rice Bowl", "Tofu with rice and vegetables."]
      ],
      Fri: [
        ["Breakfast", "08:00 AM", "28g Protein", "Paneer Paratha", "Paneer stuffed whole wheat paratha with curd."],
        ["Lunch", "01:00 PM", "32g Protein", "Soya Millet Bowl", "Soya chunks with millet and vegetables."],
        ["Dinner", "07:30 PM", "25g Protein", "Dal Paneer Curry", "Dal, paneer and chapati."]
      ],
      Sat: [
        ["Breakfast", "08:00 AM", "27g Protein", "Sprouts Paneer Bowl", "Mixed sprouts and paneer."],
        ["Lunch", "01:00 PM", "30g Protein", "Paneer Pulao", "Paneer rice with vegetables."],
        ["Dinner", "07:30 PM", "26g Protein", "Soya Vegetable Curry", "Soya chunks curry with chapati."]
      ],
      Sun: [
        ["Breakfast", "08:00 AM", "28g Protein", "Tofu Besan Chilla", "Besan chilla with tofu filling."],
        ["Lunch", "01:00 PM", "32g Protein", "Chickpea Rice Bowl", "Chickpeas, rice and curd."],
        ["Dinner", "07:30 PM", "25g Protein", "Paneer Tofu Bowl", "Paneer, tofu and mixed vegetables."]
      ]
    })
  },

  "Weight Loss": {
    "Non-Vegetarian": createWeeklyMeals("wl-nv", {
      Mon: [
        ["Breakfast", "08:00 AM", "25g Protein", "Boiled Eggs and Toast", "2 boiled eggs and whole wheat toast."],
        ["Lunch", "01:00 PM", "38g Protein", "Grilled Chicken Salad", "150g grilled chicken and fresh vegetables."],
        ["Dinner", "07:30 PM", "32g Protein", "Fish Vegetable Soup", "150g fish and mixed vegetable soup."]
      ],
      Tue: [
        ["Breakfast", "08:00 AM", "24g Protein", "Egg Vegetable Omelette", "3 eggs with vegetables."],
        ["Lunch", "01:00 PM", "36g Protein", "Chicken Brown Rice", "150g chicken and brown rice."],
        ["Dinner", "07:30 PM", "30g Protein", "Steamed Fish Plate", "150g fish with steamed vegetables."]
      ],
      Wed: [
        ["Breakfast", "08:00 AM", "25g Protein", "Chicken Egg Sandwich", "Chicken, egg and whole wheat bread."],
        ["Lunch", "01:00 PM", "38g Protein", "Chicken Millet Bowl", "150g chicken with millet and vegetables."],
        ["Dinner", "07:30 PM", "30g Protein", "Chicken Soup", "Chicken pieces with vegetable soup."]
      ],
      Thu: [
        ["Breakfast", "08:00 AM", "23g Protein", "Boiled Eggs and Oats", "2 boiled eggs and oats."],
        ["Lunch", "01:00 PM", "36g Protein", "Grilled Fish Rice", "150g fish, rice and vegetables."],
        ["Dinner", "07:30 PM", "32g Protein", "Chicken Salad", "150g chicken with fresh salad."]
      ],
      Fri: [
        ["Breakfast", "08:00 AM", "24g Protein", "Egg Spinach Omelette", "3 eggs and spinach."],
        ["Lunch", "01:00 PM", "38g Protein", "Chicken Vegetable Bowl", "150g chicken with vegetables and rice."],
        ["Dinner", "07:30 PM", "30g Protein", "Baked Fish Plate", "150g baked fish and broccoli."]
      ],
      Sat: [
        ["Breakfast", "08:00 AM", "25g Protein", "Chicken Oats Bowl", "Chicken pieces with oats."],
        ["Lunch", "01:00 PM", "36g Protein", "Fish Salad Bowl", "150g fish with vegetables."],
        ["Dinner", "07:30 PM", "30g Protein", "Egg Chicken Soup", "Egg, chicken and vegetable soup."]
      ],
      Sun: [
        ["Breakfast", "08:00 AM", "24g Protein", "Boiled Egg Sandwich", "2 eggs and whole wheat bread."],
        ["Lunch", "01:00 PM", "38g Protein", "Grilled Chicken Rice", "150g chicken, rice and salad."],
        ["Dinner", "07:30 PM", "32g Protein", "Fish Vegetable Bowl", "150g fish with mixed vegetables."]
      ]
    }),

    "Vegetarian": createWeeklyMeals("wl-v", {
      Mon: [
        ["Breakfast", "08:00 AM", "20g Protein", "Moong Dal Chilla", "2 moong dal chillas with curd."],
        ["Lunch", "01:00 PM", "25g Protein", "Chickpea Salad Bowl", "Chickpeas, cucumber, tomato and curd."],
        ["Dinner", "07:30 PM", "22g Protein", "Tofu Vegetable Bowl", "Tofu and mixed vegetables."]
      ],
      Tue: [
        ["Breakfast", "08:00 AM", "20g Protein", "Vegetable Besan Chilla", "2 besan chillas with curd."],
        ["Lunch", "01:00 PM", "25g Protein", "Rajma Brown Rice", "Rajma curry and brown rice."],
        ["Dinner", "07:30 PM", "22g Protein", "Paneer Vegetable Soup", "Paneer with mixed vegetable soup."]
      ],
      Wed: [
        ["Breakfast", "08:00 AM", "21g Protein", "Sprouts Salad Bowl", "Mixed sprouts, curd and vegetables."],
        ["Lunch", "01:00 PM", "25g Protein", "Soya Vegetable Rice", "Soya chunks with rice and vegetables."],
        ["Dinner", "07:30 PM", "22g Protein", "Tofu Chapati", "Tofu curry with 2 chapatis."]
      ],
      Thu: [
        ["Breakfast", "08:00 AM", "20g Protein", "Oats Curd Bowl", "Oats, curd and seeds."],
        ["Lunch", "01:00 PM", "25g Protein", "Chickpea Chapati", "Chickpea curry with chapati."],
        ["Dinner", "07:30 PM", "22g Protein", "Paneer Stir Fry", "Paneer with mixed vegetables."]
      ],
      Fri: [
        ["Breakfast", "08:00 AM", "20g Protein", "Paneer Toast", "Paneer filling with whole wheat toast."],
        ["Lunch", "01:00 PM", "25g Protein", "Moong Dal Rice", "Moong dal, rice and vegetables."],
        ["Dinner", "07:30 PM", "22g Protein", "Tofu Vegetable Soup", "Tofu with vegetable soup."]
      ],
      Sat: [
        ["Breakfast", "08:00 AM", "21g Protein", "Besan Vegetable Omelette", "Besan and mixed vegetables."],
        ["Lunch", "01:00 PM", "25g Protein", "Soya Salad Bowl", "Soya chunks and fresh vegetables."],
        ["Dinner", "07:30 PM", "22g Protein", "Dal Chapati", "Mixed dal with 2 chapatis."]
      ],
      Sun: [
        ["Breakfast", "08:00 AM", "20g Protein", "Moong Dal Dosa", "2 moong dal dosas with curd."],
        ["Lunch", "01:00 PM", "25g Protein", "Paneer Rice Bowl", "Paneer, rice and vegetables."],
        ["Dinner", "07:30 PM", "22g Protein", "Chickpea Vegetable Bowl", "Chickpeas with mixed vegetables."]
      ]
    })
  },

  "Muscle Building": {
    "Non-Vegetarian": createWeeklyMeals("mb-nv", {
      Mon: [
        ["Breakfast", "08:00 AM", "32g Protein", "Boiled Eggs and Oats", "3 boiled eggs and 1 cup oats."],
        ["Lunch", "01:00 PM", "45g Protein", "Chicken Rice Bowl", "150g grilled chicken with rice."],
        ["Dinner", "08:00 PM", "38g Protein", "Grilled Fish", "150g grilled fish with vegetables."]
      ],
      Tue: [
        ["Breakfast", "08:00 AM", "34g Protein", "Chicken Egg Sandwich", "Chicken, 3 eggs and whole wheat bread."],
        ["Lunch", "01:00 PM", "46g Protein", "Chicken Pasta", "180g chicken with whole wheat pasta."],
        ["Dinner", "08:00 PM", "38g Protein", "Fish Sweet Potato", "150g fish and sweet potato."]
      ],
      Wed: [
        ["Breakfast", "08:00 AM", "32g Protein", "Egg Oats Pancake", "3 eggs and oats."],
        ["Lunch", "01:00 PM", "45g Protein", "Chicken Brown Rice", "180g chicken with brown rice."],
        ["Dinner", "08:00 PM", "40g Protein", "Chicken Chapati", "Chicken curry with 2 chapatis."]
      ],
      Thu: [
        ["Breakfast", "08:00 AM", "33g Protein", "Chicken Omelette", "3 eggs with chicken pieces."],
        ["Lunch", "01:00 PM", "46g Protein", "Fish Rice Bowl", "180g fish with rice and vegetables."],
        ["Dinner", "08:00 PM", "38g Protein", "Grilled Chicken Plate", "150g chicken with potatoes."]
      ],
      Fri: [
        ["Breakfast", "08:00 AM", "32g Protein", "Egg Paneer Toast", "Eggs, paneer and whole wheat toast."],
        ["Lunch", "01:00 PM", "45g Protein", "Chicken Quinoa Bowl", "180g chicken with quinoa."],
        ["Dinner", "08:00 PM", "40g Protein", "Fish Vegetable Curry", "180g fish curry with rice."]
      ],
      Sat: [
        ["Breakfast", "08:00 AM", "34g Protein", "Chicken Oats Bowl", "Chicken pieces and oats."],
        ["Lunch", "01:00 PM", "46g Protein", "Chicken Millet Bowl", "180g chicken with millet."],
        ["Dinner", "08:00 PM", "38g Protein", "Egg Chicken Curry", "Egg and chicken curry with chapati."]
      ],
      Sun: [
        ["Breakfast", "08:00 AM", "32g Protein", "Boiled Eggs and Toast", "4 boiled eggs and whole wheat toast."],
        ["Lunch", "01:00 PM", "45g Protein", "Grilled Chicken Rice", "180g chicken with rice."],
        ["Dinner", "08:00 PM", "40g Protein", "Baked Fish Plate", "180g baked fish with vegetables."]
      ]
    }),

    "Vegetarian": createWeeklyMeals("mb-v", {
      Mon: [
        ["Breakfast", "08:00 AM", "25g Protein", "Paneer Sandwich", "Paneer filling with whole wheat bread."],
        ["Lunch", "01:00 PM", "28g Protein", "Paneer Rice Bowl", "Paneer with rice and vegetables."],
        ["Dinner", "08:00 PM", "24g Protein", "Dal Chapati", "Dal with 2 chapatis."]
      ],
      Tue: [
        ["Breakfast", "08:00 AM", "26g Protein", "Soya Oats Bowl", "Soya chunks and oats."],
        ["Lunch", "01:00 PM", "30g Protein", "Tofu Brown Rice", "Tofu with brown rice and vegetables."],
        ["Dinner", "08:00 PM", "25g Protein", "Paneer Curry", "Paneer curry with chapati."]
      ],
      Wed: [
        ["Breakfast", "08:00 AM", "25g Protein", "Moong Dal Paneer Chilla", "Moong dal chilla with paneer."],
        ["Lunch", "01:00 PM", "30g Protein", "Soya Rice Bowl", "Soya chunks with rice and vegetables."],
        ["Dinner", "08:00 PM", "24g Protein", "Tofu Vegetable Stir Fry", "Tofu with mixed vegetables."]
      ],
      Thu: [
        ["Breakfast", "08:00 AM", "26g Protein", "Paneer Oats Bowl", "Paneer and oats with milk."],
        ["Lunch", "01:00 PM", "30g Protein", "Rajma Rice Bowl", "Rajma curry, rice and curd."],
        ["Dinner", "08:00 PM", "25g Protein", "Soya Chapati", "Soya chunks curry with chapati."]
      ],
      Fri: [
        ["Breakfast", "08:00 AM", "25g Protein", "Paneer Paratha", "Paneer stuffed paratha with curd."],
        ["Lunch", "01:00 PM", "30g Protein", "Chickpea Rice Bowl", "Chickpeas, rice and vegetables."],
        ["Dinner", "08:00 PM", "24g Protein", "Tofu Paneer Bowl", "Tofu, paneer and vegetables."]
      ],
      Sat: [
        ["Breakfast", "08:00 AM", "26g Protein", "Sprouts Paneer Bowl", "Mixed sprouts and paneer."],
        ["Lunch", "01:00 PM", "30g Protein", "Soya Millet Bowl", "Soya chunks with millet and vegetables."],
        ["Dinner", "08:00 PM", "25g Protein", "Paneer Chapati", "Paneer curry with 2 chapatis."]
      ],
      Sun: [
        ["Breakfast", "08:00 AM", "25g Protein", "Tofu Besan Chilla", "Besan chilla with tofu filling."],
        ["Lunch", "01:00 PM", "30g Protein", "Paneer Pulao", "Paneer rice with mixed vegetables."],
        ["Dinner", "08:00 PM", "24g Protein", "Dal Tofu Bowl", "Dal, tofu and vegetables."]
      ]
    })
  }
};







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
//     type: "Breakfast",
//     time: "",
//     protein: "",
//     name: "",
//     portion: "",
//     image: "",
//   });

//   const handleChange = (e) => {
//     setForm({
//       ...form,
//       [e.target.name]: e.target.value,
//     });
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
//       <div
//         className="adiet-modal"
//         onClick={(e) => e.stopPropagation()}
//       >
//         <div className="adiet-modal-header">
//           <h3>Add New Meal</h3>
//           <button
//             className="adiet-modal-close"
//             onClick={onClose}
//           >
//             <FiX />
//           </button>
//         </div>

//         <div className="adiet-modal-body">
//           <label>Meal Type</label>
//           <select
//             name="type"
//             value={form.type}
//             onChange={handleChange}
//           >
//             {MEAL_TYPES.map((t) => (
//               <option key={t} value={t}>
//                 {t}
//               </option>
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
//           <button
//             className="adiet-btn-cancel"
//             onClick={onClose}
//           >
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

  "Egg White Spinach Omelette": {
    calories: 220, protein: 28, carbs: 15, fats: 7,
    goals: ["Fat Loss", "Strength Training", "Weight Loss", "Muscle Building"]
  },

  "Grilled Chicken Rice Bowl": {
    calories: 450, protein: 42, carbs: 48, fats: 8,
    goals: ["Strength Training", "Muscle Building"]
  },

  "Baked Fish with Broccoli": {
    calories: 320, protein: 35, carbs: 25, fats: 10,
    goals: ["Fat Loss", "Strength Training", "Weight Loss", "Muscle Building"]
  },

  "Boiled Eggs and Oats": {
    calories: 380, protein: 25, carbs: 35, fats: 15,
    goals: ["Strength Training", "Muscle Building"]
  },

  "Chicken Salad Bowl": {
    calories: 300, protein: 38, carbs: 18, fats: 9,
    goals: ["Fat Loss", "Strength Training", "Weight Loss", "Muscle Building"]
  },

  "Chicken Vegetable Soup": {
    calories: 280, protein: 32, carbs: 25, fats: 7,
    goals: ["Fat Loss", "Strength Training", "Weight Loss", "Muscle Building"]
  },

  "Chicken Egg Sandwich": {
    calories: 390, protein: 26, carbs: 35, fats: 15,
    goals: ["Strength Training", "Muscle Building"]
  },

  "Chicken Omelette": {
    calories: 320, protein: 26, carbs: 8, fats: 18,
    goals: ["Fat Loss", "Strength Training", "Weight Loss", "Muscle Building"]
  },

  "Chicken Brown Rice": {
    calories: 450, protein: 40, carbs: 48, fats: 9,
    goals: ["Strength Training", "Muscle Building"]
  },

  "Chicken Vegetable Stir Fry": {
    calories: 280, protein: 30, carbs: 15, fats: 10,
    goals: ["Fat Loss", "Strength Training", "Weight Loss", "Muscle Building"]
  },

  "Chicken Quinoa Bowl": {
    calories: 440, protein: 42, carbs: 40, fats: 10,
    goals: ["Strength Training", "Muscle Building"]
  },

  "Grilled Fish Rice": {
    calories: 420, protein: 40, carbs: 45, fats: 9,
    goals: ["Strength Training", "Muscle Building"]
  },

  "Grilled Chicken Salad": {
    calories: 330, protein: 32, carbs: 15, fats: 14,
    goals: ["Fat Loss", "Strength Training", "Weight Loss", "Muscle Building"]
  },

  "Fish Rice Bowl": {
    calories: 420, protein: 40, carbs: 45, fats: 9,
    goals: ["Strength Training", "Muscle Building"]
  },

  "Steamed Fish Plate": {
    calories: 280, protein: 30, carbs: 15, fats: 10,
    goals: ["Fat Loss", "Strength Training", "Weight Loss", "Muscle Building"]
  },
"Baked Fish Plate": {
    calories: 280, protein: 30, carbs: 15, fats: 10,
    goals: ["Fat Loss", "Strength Training", "Weight Loss", "Muscle Building"]
  },
  "Baked Fish with Vegetables": {
    calories: 300, protein: 32, carbs: 18, fats: 10,
    goals: ["Fat Loss", "Strength Training", "Weight Loss", "Muscle Building"]
  },
  "Boiled Egg Sandwich": {
    calories: 330, protein: 24, carbs: 35, fats: 11,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Boiled Egg Toast": {
    calories: 280, protein: 20, carbs: 25, fats: 10,
    goals: ["Fat Loss", "Strength Training", "Weight Loss", "Muscle Building"]
  },
  "Boiled Eggs and Toast": {
    calories: 320, protein: 25, carbs: 30, fats: 12,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Chicken Chapati": {
    calories: 420, protein: 38, carbs: 40, fats: 12,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Chicken Egg Omelette": {
    calories: 380, protein: 35, carbs: 8, fats: 22,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Chicken Egg Wrap": {
    calories: 390, protein: 32, carbs: 35, fats: 13,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Chicken Millet Bowl": {
    calories: 430, protein: 40, carbs: 45, fats: 9,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Chicken Oats Bowl": {
    calories: 380, protein: 35, carbs: 35, fats: 10,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Chicken Pasta": {
    calories: 450, protein: 38, carbs: 50, fats: 10,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Chicken Pasta Bowl": {
    calories: 460, protein: 40, carbs: 52, fats: 10,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Chicken Rice Bowl": {
    calories: 430, protein: 40, carbs: 48, fats: 8,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Chicken Rice Plate": {
    calories: 440, protein: 40, carbs: 48, fats: 9,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Chicken Salad": {
    calories: 290, protein: 35, carbs: 15, fats: 9,
    goals: ["Fat Loss", "Strength Training", "Weight Loss", "Muscle Building"]
  },
  "Chicken Soup": {
    calories: 250, protein: 30, carbs: 15, fats: 7,
    goals: ["Fat Loss", "Strength Training", "Weight Loss", "Muscle Building"]
  },
  "Chicken Vegetable Bowl": {
    calories: 350, protein: 35, carbs: 30, fats: 9,
    goals: ["Fat Loss", "Strength Training", "Weight Loss", "Muscle Building"]
  },
  "Egg Chicken Curry": {
    calories: 400, protein: 35, carbs: 15, fats: 20,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Egg Chicken Sandwich": {
    calories: 390, protein: 32, carbs: 35, fats: 13,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Egg Chicken Soup": {
    calories: 280, protein: 30, carbs: 12, fats: 10,
    goals: ["Fat Loss", "Strength Training", "Weight Loss", "Muscle Building"]
  },
  "Egg Oats Pancake": {
    calories: 340, protein: 25, carbs: 35, fats: 12,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Egg Paneer Toast": {
    calories: 380, protein: 28, carbs: 30, fats: 16,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Egg Spinach Omelette": {
    calories: 240, protein: 22, carbs: 8, fats: 13,
    goals: ["Fat Loss", "Strength Training", "Weight Loss", "Muscle Building"]
  },
  "Egg Vegetable Omelette": {
    calories: 250, protein: 20, carbs: 12, fats: 14,
    goals: ["Fat Loss", "Strength Training", "Weight Loss", "Muscle Building"]
  },
  "Fish Brown Rice Bowl": {
    calories: 420, protein: 38, carbs: 45, fats: 9,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Fish Potato Plate": {
    calories: 380, protein: 35, carbs: 35, fats: 9,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Fish Salad Bowl": {
    calories: 290, protein: 32, carbs: 15, fats: 10,
    goals: ["Fat Loss", "Strength Training", "Weight Loss", "Muscle Building"]
  },
  "Fish Soup": {
    calories: 240, protein: 30, carbs: 12, fats: 7,
    goals: ["Fat Loss", "Strength Training", "Weight Loss", "Muscle Building"]
  },
  "Fish Sweet Potato": {
    calories: 390, protein: 35, carbs: 38, fats: 9,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Fish Sweet Potato Plate": {
    calories: 400, protein: 38, carbs: 40, fats: 9,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Fish Vegetable Bowl": {
    calories: 280, protein: 32, carbs: 18, fats: 8,
    goals: ["Fat Loss", "Strength Training", "Weight Loss", "Muscle Building"]
  },
  "Fish Vegetable Curry": {
    calories: 380, protein: 35, carbs: 25, fats: 15,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Fish Vegetable Soup": {
    calories: 250, protein: 30, carbs: 15, fats: 7,
    goals: ["Fat Loss", "Strength Training", "Weight Loss", "Muscle Building"]
  },
  "Grilled Chicken Plate": {
    calories: 400, protein: 42, carbs: 30, fats: 10,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Grilled Chicken Quinoa": {
    calories: 440, protein: 42, carbs: 40, fats: 10,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Grilled Chicken Rice": {
    calories: 430, protein: 40, carbs: 48, fats: 8,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Grilled Fish": {
    calories: 260, protein: 35, carbs: 5, fats: 11,
    goals: ["Fat Loss", "Strength Training", "Weight Loss", "Muscle Building"]
  },
  "Grilled Fish Salad": {
    calories: 290, protein: 35, carbs: 15, fats: 9,
    goals: ["Fat Loss", "Strength Training", "Weight Loss", "Muscle Building"]
  },
  "Masala Egg Chicken Bowl": {
    calories: 390, protein: 35, carbs: 15, fats: 18,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Masala Egg Omelette": {
    calories: 280, protein: 24, carbs: 10, fats: 16,
    goals: ["Fat Loss", "Strength Training", "Weight Loss", "Muscle Building"]
  },










  // VEGETARIAN

  "Paneer Bhurji": {
    calories: 450, protein: 22, carbs: 40, fats: 20,
    goals: ["Strength Training", "Muscle Building"]
  },

  "Soya Chunks Rice Bowl": {
    calories: 400, protein: 28, carbs: 55, fats: 8,
    goals: ["Strength Training", "Muscle Building"]
  },

  "Tofu Vegetable Stir Fry": {
    calories: 280, protein: 20, carbs: 18, fats: 14,
    goals: ["Fat Loss", "Strength Training", "Weight Loss", "Muscle Building"]
  },

  "Moong Dal Chilla": {
    calories: 300, protein: 22, carbs: 35, fats: 8,
    goals: ["Fat Loss", "Strength Training", "Weight Loss", "Muscle Building"]
  },

  "Chickpea Salad Bowl": {
    calories: 320, protein: 25, carbs: 45, fats: 6,
    goals: ["Fat Loss", "Strength Training", "Weight Loss", "Muscle Building"]
  },

  "Paneer Sandwich": {
    calories: 380, protein: 20, carbs: 35, fats: 16,
    goals: ["Strength Training", "Muscle Building"]
  },

  "Soya Vegetable Pulao": {
    calories: 400, protein: 28, carbs: 55, fats: 8,
    goals: ["Strength Training", "Muscle Building"]
  },

  "Paneer Oats Bowl": {
    calories: 380, protein: 22, carbs: 35, fats: 16,
    goals: ["Strength Training", "Muscle Building"]
  },

  "Rajma Brown Rice": {
    calories: 420, protein: 26, carbs: 65, fats: 7,
    goals: ["Strength Training", "Muscle Building"]
  },

  "Tofu Brown Rice": {
    calories: 400, protein: 20, carbs: 48, fats: 12,
    goals: ["Strength Training", "Muscle Building"]
  },

  "Paneer Rice Bowl": {
    calories: 430, protein: 28, carbs: 45, fats: 16,
    goals: ["Strength Training", "Muscle Building"]
  },

  "Dal Chapati": {
    calories: 350, protein: 22, carbs: 55, fats: 7,
    goals: ["Fat Loss", "Strength Training", "Weight Loss", "Muscle Building"]
  },

  "Soya Chapati": {
    calories: 420, protein: 28, carbs: 50, fats: 10,
    goals: ["Strength Training", "Muscle Building"]
  },

  "Tofu Vegetable Soup": {
    calories: 250, protein: 20, carbs: 18, fats: 10,
    goals: ["Fat Loss", "Strength Training", "Weight Loss", "Muscle Building"]
  },

  "Besan Chilla": {
    calories: 320, protein: 22, carbs: 35, fats: 10,
    goals: ["Fat Loss", "Strength Training", "Weight Loss", "Muscle Building"]
  },

  "Chickpea Rice Bowl": {
    calories: 420, protein: 26, carbs: 65, fats: 7,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Sprouts Paneer Bowl": {
  calories: 320, protein: 22, carbs: 25, fats: 12,
  goals: ["Fat Loss", "Strength Training", "Weight Loss", "Muscle Building"]
},

"Besan Vegetable Omelette": {
    calories: 280, protein: 18, carbs: 32, fats: 9,
    goals: ["Fat Loss", "Strength Training", "Weight Loss", "Muscle Building"]
  },
  "Chickpea Chapati": {
    calories: 380, protein: 20, carbs: 55, fats: 9,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Chickpea Paneer Bowl": {
    calories: 390, protein: 25, carbs: 40, fats: 14,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Chickpea Vegetable Bowl": {
    calories: 320, protein: 20, carbs: 45, fats: 8,
    goals: ["Fat Loss", "Strength Training", "Weight Loss", "Muscle Building"]
  },
  "Dal Paneer Curry": {
    calories: 380, protein: 25, carbs: 35, fats: 15,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Dal Tofu Bowl": {
    calories: 330, protein: 24, carbs: 35, fats: 10,
    goals: ["Fat Loss", "Strength Training", "Weight Loss", "Muscle Building"]
  },
  "Dal Vegetable Soup": {
    calories: 220, protein: 15, carbs: 30, fats: 5,
    goals: ["Fat Loss", "Strength Training", "Weight Loss", "Muscle Building"]
  },
  "Moong Dal Dosa": {
    calories: 280, protein: 18, carbs: 38, fats: 7,
    goals: ["Fat Loss", "Strength Training", "Weight Loss", "Muscle Building"]
  },
  "Moong Dal Paneer Chilla": {
    calories: 350, protein: 25, carbs: 32, fats: 12,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Moong Dal Rice": {
    calories: 350, protein: 18, carbs: 55, fats: 6,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Oats Curd Bowl": {
    calories: 300, protein: 18, carbs: 42, fats: 8,
    goals: ["Fat Loss", "Strength Training", "Weight Loss", "Muscle Building"]
  },
  "Paneer Chapati": {
    calories: 400, protein: 25, carbs: 40, fats: 15,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Paneer Curry": {
    calories: 380, protein: 24, carbs: 20, fats: 22,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Paneer Oats Chilla": {
    calories: 340, protein: 24, carbs: 35, fats: 11,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Paneer Paratha": {
    calories: 420, protein: 22, carbs: 48, fats: 16,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Paneer Pulao": {
    calories: 430, protein: 25, carbs: 55, fats: 14,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Paneer Stir Fry": {
    calories: 300, protein: 22, carbs: 15, fats: 18,
    goals: ["Fat Loss", "Strength Training", "Weight Loss", "Muscle Building"]
  },
  "Paneer Toast": {
    calories: 320, protein: 20, carbs: 30, fats: 13,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Paneer Tofu Bowl": {
    calories: 350, protein: 28, carbs: 20, fats: 18,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Paneer Vegetable Bowl": {
    calories: 320, protein: 24, carbs: 20, fats: 16,
    goals: ["Fat Loss", "Strength Training", "Weight Loss", "Muscle Building"]
  },
  "Paneer Vegetable Curry": {
    calories: 390, protein: 24, carbs: 25, fats: 22,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Paneer Vegetable Soup": {
    calories: 250, protein: 18, carbs: 18, fats: 12,
    goals: ["Fat Loss", "Strength Training", "Weight Loss", "Muscle Building"]
  },
  "Rajma Rice Bowl": {
    calories: 420, protein: 24, carbs: 65, fats: 7,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Soya Curry Rice": {
    calories: 420, protein: 28, carbs: 55, fats: 9,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Soya Millet Bowl": {
    calories: 390, protein: 30, carbs: 45, fats: 8,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Soya Oats Bowl": {
    calories: 350, protein: 28, carbs: 38, fats: 8,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Soya Oats Upma": {
    calories: 340, protein: 25, carbs: 40, fats: 8,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Soya Rice Bowl": {
    calories: 400, protein: 28, carbs: 55, fats: 8,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Soya Salad Bowl": {
    calories: 280, protein: 25, carbs: 25, fats: 8,
    goals: ["Fat Loss", "Strength Training", "Weight Loss", "Muscle Building"]
  },
  "Soya Vegetable Curry": {
    calories: 350, protein: 28, carbs: 30, fats: 12,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Soya Vegetable Rice": {
    calories: 390, protein: 26, carbs: 52, fats: 8,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Sprouts Salad Bowl": {
    calories: 220, protein: 15, carbs: 30, fats: 5,
    goals: ["Fat Loss", "Strength Training", "Weight Loss", "Muscle Building"]
  },
  "Tofu Besan Chilla": {
    calories: 300, protein: 22, carbs: 30, fats: 11,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Tofu Chapati": {
    calories: 350, protein: 22, carbs: 40, fats: 10,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Tofu Paneer Bowl": {
    calories: 350, protein: 28, carbs: 20, fats: 18,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Tofu Paneer Stir Fry": {
    calories: 320, protein: 25, carbs: 18, fats: 16,
    goals: ["Fat Loss", "Strength Training", "Weight Loss", "Muscle Building"]
  },
  "Tofu Rice Bowl": {
    calories: 380, protein: 22, carbs: 48, fats: 11,
    goals: ["Strength Training", "Muscle Building"]
  },
  "Tofu Stir Fry": {
    calories: 260, protein: 20, carbs: 15, fats: 13,
    goals: ["Fat Loss", "Strength Training", "Weight Loss", "Muscle Building"]
  },
  "Tofu Vegetable Bowl": {
    calories: 280, protein: 20, carbs: 20, fats: 12,
    goals: ["Fat Loss", "Strength Training", "Weight Loss", "Muscle Building"]
  },
  "Vegetable Besan Chilla": {
    calories: 280, protein: 18, carbs: 32, fats: 9,
    goals: ["Fat Loss", "Strength Training", "Weight Loss", "Muscle Building"]
  },
  "Vegetable Dal Khichdi": {
    calories: 320, protein: 16, carbs: 50, fats: 7,
    goals: ["Fat Loss", "Strength Training", "Weight Loss", "Muscle Building"]
  }

  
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
      image: form.image || "",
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

          {form.name && nutrition && (
            <div className="adiet-goal-recommendation">
              <h4>Suitable Fitness Goals</h4>

              <div className="adiet-goal-tags">
                {nutrition.goals?.map((goal) => (
                  <span key={goal} className="adiet-goal-tag">
                    {goal}
                  </span>
                ))}
              </div>

              <p>
                {nutrition.goals?.includes(form.goal)
                  ? `✓ ${form.name} is suitable for ${form.goal}.`
                  : `${form.name} is not currently recommended for ${form.goal}.`}
              </p>
            </div>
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



