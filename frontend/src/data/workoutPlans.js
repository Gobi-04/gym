// src/data/workoutPlans.js
// Fat Loss + Strength Training plans (Muscle Building plan MemberDashboard.jsx la irukku)
//
// File path rule:
//   video : /videos/<plan_id>/<day>/<slug>.mp4
//   image : /images/<plan_id>/<day>/<slug>.jpeg
// Example: fl(1101, "mon", "burpees", "Burpees", "Full Body")
//   -> /videos/fat_loss/mon/burpees.mp4  and  /images/fat_loss/mon/burpees.jpeg

const DEFAULT_IMG =
  "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=900";

const DEFAULT_STEPS = [
  "Set up with correct posture.",
  "Perform the movement slowly.",
  "Control the return.",
  "Repeat for all reps.",
];

// Base exercise object (same shape as MemberDashboard's ex())
const makeExercise = (planId) => (id, day, slug, title, muscle, opts = {}) => ({
  id,
  title,
  image: `/images/${planId}/${day}/${slug}.jpeg`,
  videoUrl: `/videos/${planId}/${day}/${slug}.mp4`,
  fallbackImage: DEFAULT_IMG,
  sets: opts.sets ?? 3,
  reps: opts.reps ?? "10 - 12 Reps",
  duration: opts.duration ?? "10 Minutes",
  muscle,
  description:
    opts.description ??
    `${title} helps build ${muscle.toLowerCase()} strength and control.`,
  steps: opts.steps ?? DEFAULT_STEPS,
});

/* =====================================================
   FAT LOSS   (folder: fat_loss)
   ===================================================== */
const fl = makeExercise("fat_loss");

export const fatLossPlan = {
  Mon: {
    focus: "Full Body HIIT Circuit",
    exercises: [
      fl(1101, "mon", "burpees", "Burpees", "Full Body", { sets: 4, reps: "12 Reps" }),
      fl(1102, "mon", "jump-squats", "Jump Squats", "Legs", { sets: 4, reps: "15 Reps" }),
      fl(1103, "mon", "mountain-climbers", "Mountain Climbers", "Core", { sets: 4, reps: "40 Sec" }),
      fl(1104, "mon", "high-knees", "High Knees", "Cardio", { sets: 4, reps: "40 Sec" }),
      fl(1105, "mon", "push-ups", "Push Ups", "Chest", { sets: 3, reps: "12 Reps" }),
      fl(1106, "mon", "plank", "Plank", "Core", { sets: 3, reps: "45 Sec" }),
    ],
  },
  Tue: {
    focus: "Lower Body Fat Burn",
    exercises: [
      fl(1201, "tue", "bodyweight-squats", "Bodyweight Squats", "Legs", { reps: "20 Reps" }),
      fl(1202, "tue", "walking-lunges", "Walking Lunges", "Legs", { reps: "12 Each Leg" }),
      fl(1203, "tue", "glute-bridge", "Glute Bridge", "Glutes", { reps: "15 Reps" }),
      fl(1204, "tue", "step-ups", "Step Ups", "Legs", { reps: "12 Each Leg" }),
      fl(1205, "tue", "calf-raise", "Calf Raise", "Calves", { reps: "20 Reps" }),
      fl(1206, "tue", "wall-sit", "Wall Sit", "Legs", { reps: "45 Sec" }),
    ],
  },
  Wed: {
    focus: "Upper Body & Core",
    exercises: [
      fl(1301, "wed", "dumbbell-shoulder-press", "Dumbbell Shoulder Press", "Shoulders"),
      fl(1302, "wed", "bent-over-row", "Bent Over Row", "Back"),
      fl(1303, "wed", "tricep-dips", "Tricep Dips", "Triceps"),
      fl(1304, "wed", "russian-twist", "Russian Twist", "Core", { reps: "20 Reps" }),
      fl(1305, "wed", "bicycle-crunches", "Bicycle Crunches", "Core", { reps: "20 Reps" }),
      fl(1306, "wed", "leg-raises", "Leg Raises", "Core", { reps: "12 Reps" }),
    ],
  },
  Thu: {
    focus: "Cardio Intervals",
    exercises: [
      fl(1401, "thu", "treadmill-intervals", "Treadmill Intervals", "Cardio", { sets: 1, reps: "20 Min", duration: "20 Minutes" }),
      fl(1402, "thu", "jump-rope", "Jump Rope", "Cardio", { sets: 4, reps: "60 Sec" }),
      fl(1403, "thu", "rowing-machine", "Rowing Machine", "Cardio", { sets: 1, reps: "10 Min", duration: "10 Minutes" }),
      fl(1404, "thu", "skater-jumps", "Skater Jumps", "Legs", { reps: "30 Sec" }),
      fl(1405, "thu", "box-jumps", "Box Jumps", "Legs", { reps: "10 Reps" }),
      fl(1406, "thu", "shadow-boxing", "Shadow Boxing", "Cardio", { reps: "60 Sec" }),
    ],
  },
  Fri: {
    focus: "Full Body Strength Circuit",
    exercises: [
      fl(1501, "fri", "kettlebell-swing", "Kettlebell Swing", "Full Body", { reps: "15 Reps" }),
      fl(1502, "fri", "goblet-squat", "Goblet Squat", "Legs"),
      fl(1503, "fri", "dumbbell-thruster", "Dumbbell Thruster", "Full Body"),
      fl(1504, "fri", "renegade-row", "Renegade Row", "Back"),
      fl(1505, "fri", "battle-ropes", "Battle Ropes", "Cardio", { reps: "30 Sec" }),
      fl(1506, "fri", "sit-ups", "Sit Ups", "Core", { reps: "20 Reps" }),
    ],
  },
  Sat: {
    focus: "Steady Cardio & Mobility",
    exercises: [
      fl(1601, "sat", "brisk-walk", "Brisk Walk", "Cardio", { sets: 1, reps: "30 Min", duration: "30 Minutes" }),
      fl(1602, "sat", "cycling", "Cycling", "Cardio", { sets: 1, reps: "20 Min", duration: "20 Minutes" }),
      fl(1603, "sat", "hip-mobility-flow", "Hip Mobility Flow", "Mobility"),
      fl(1604, "sat", "cat-cow-stretch", "Cat Cow Stretch", "Mobility"),
      fl(1605, "sat", "hamstring-stretch", "Hamstring Stretch", "Mobility"),
      fl(1606, "sat", "full-body-stretch", "Full Body Stretch", "Mobility"),
    ],
  },
  Sun: { focus: "Recovery & Rest", exercises: [] },
};

/* =====================================================
   STRENGTH TRAINING   (folder: strength_training)
   ===================================================== */
const st = makeExercise("strength_training");

export const strengthPlan = {
  Mon: {
    focus: "Squat Day - Lower Power",
    exercises: [
      st(2101, "mon", "barbell-back-squat", "Barbell Back Squat", "Legs", { sets: 5, reps: "5 Reps" }),
      st(2102, "mon", "front-squat", "Front Squat", "Quads", { sets: 4, reps: "6 Reps" }),
      st(2103, "mon", "leg-press", "Leg Press", "Legs", { sets: 4, reps: "8 Reps" }),
      st(2104, "mon", "romanian-deadlift", "Romanian Deadlift", "Hamstrings", { sets: 4, reps: "8 Reps" }),
      st(2105, "mon", "standing-calf-raise", "Standing Calf Raise", "Calves", { reps: "15 Reps" }),
      st(2106, "mon", "hanging-leg-raise", "Hanging Leg Raise", "Core", { reps: "12 Reps" }),
    ],
  },
  Tue: {
    focus: "Bench Day - Upper Push",
    exercises: [
      st(2201, "tue", "flat-barbell-bench-press", "Flat Barbell Bench Press", "Chest", { sets: 5, reps: "5 Reps" }),
      st(2202, "tue", "incline-barbell-press", "Incline Barbell Press", "Upper Chest", { sets: 4, reps: "6 Reps" }),
      st(2203, "tue", "close-grip-bench-press", "Close Grip Bench Press", "Triceps", { sets: 4, reps: "6 Reps" }),
      st(2204, "tue", "weighted-dips", "Weighted Dips", "Chest & Triceps", { sets: 3, reps: "8 Reps" }),
      st(2205, "tue", "dumbbell-fly", "Dumbbell Fly", "Chest"),
      st(2206, "tue", "triceps-pushdown", "Triceps Pushdown", "Triceps"),
    ],
  },
  Wed: {
    focus: "Deadlift Day - Posterior Chain",
    exercises: [
      st(2301, "wed", "conventional-deadlift", "Conventional Deadlift", "Full Body", { sets: 5, reps: "3 Reps" }),
      st(2302, "wed", "barbell-row", "Barbell Row", "Back", { sets: 4, reps: "6 Reps" }),
      st(2303, "wed", "rack-pull", "Rack Pull", "Back", { sets: 4, reps: "5 Reps" }),
      st(2304, "wed", "weighted-pull-ups", "Weighted Pull Ups", "Back", { sets: 4, reps: "6 Reps" }),
      st(2305, "wed", "good-morning", "Good Morning", "Hamstrings"),
      st(2306, "wed", "plank", "Plank", "Core", { reps: "60 Sec" }),
    ],
  },
  Thu: {
    focus: "Overhead Press - Shoulder Power",
    exercises: [
      st(2401, "thu", "standing-overhead-press", "Standing Overhead Press", "Shoulders", { sets: 5, reps: "5 Reps" }),
      st(2402, "thu", "push-press", "Push Press", "Shoulders", { sets: 4, reps: "5 Reps" }),
      st(2403, "thu", "lateral-raise", "Lateral Raise", "Shoulders", { reps: "12 Reps" }),
      st(2404, "thu", "face-pull", "Face Pull", "Rear Delts", { reps: "15 Reps" }),
      st(2405, "thu", "barbell-shrug", "Barbell Shrug", "Traps", { reps: "10 Reps" }),
      st(2406, "thu", "barbell-curl", "Barbell Curl", "Biceps", { reps: "8 Reps" }),
    ],
  },
  Fri: {
    focus: "Power & Explosive Lifts",
    exercises: [
      st(2501, "fri", "power-clean", "Power Clean", "Full Body", { sets: 5, reps: "3 Reps" }),
      st(2502, "fri", "box-jump", "Box Jump", "Legs", { sets: 4, reps: "5 Reps" }),
      st(2503, "fri", "kettlebell-swing", "Kettlebell Swing", "Full Body", { sets: 4, reps: "12 Reps" }),
      st(2504, "fri", "medicine-ball-slam", "Medicine Ball Slam", "Full Body", { reps: "10 Reps" }),
      st(2505, "fri", "farmers-walk", "Farmers Walk", "Grip & Core", { reps: "40 Sec" }),
      st(2506, "fri", "sled-push", "Sled Push", "Legs", { reps: "20 Meters" }),
    ],
  },
  Sat: {
    focus: "Accessory Work & Mobility",
    exercises: [
      st(2601, "sat", "bulgarian-split-squat", "Bulgarian Split Squat", "Legs", { reps: "10 Each Leg" }),
      st(2602, "sat", "dumbbell-row", "Dumbbell Row", "Back"),
      st(2603, "sat", "hammer-curl", "Hammer Curl", "Biceps"),
      st(2604, "sat", "ab-wheel-rollout", "Ab Wheel Rollout", "Core", { reps: "10 Reps" }),
      st(2605, "sat", "hip-mobility-flow", "Hip Mobility Flow", "Mobility"),
      st(2606, "sat", "full-body-stretch", "Full Body Stretch", "Mobility"),
    ],
  },
  Sun: { focus: "Recovery & Rest", exercises: [] },
};