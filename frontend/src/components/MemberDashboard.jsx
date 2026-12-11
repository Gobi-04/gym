import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { api } from "../services/api";
import { dietPlanData, dailyWorkoutSynergy, getDynamicMealOptions } from "../data/dietData";
import { fatLossPlan, strengthPlan } from "../data/workoutPlans";
// import workoutPlans from "../data/workout_plans.json";
import {
  FiGrid,
  FiActivity,
  FiCoffee,
  FiCreditCard,
  FiUser,
  FiLogOut,
  FiCalendar,
  FiPlay,
  FiBell,
  FiArrowLeft,
  FiClock,
  FiCheckCircle,
  FiMenu,
  FiX,
  FiSun,
  FiMoon,
  FiZap,
  FiRefreshCw,
  FiDroplet,
  FiPlus,
  FiMinus,
  FiRotateCcw,
  FiEdit2,
  FiCheck,
  FiSliders,
  FiChevronDown,
} from "react-icons/fi";

import "../styles/MemberDashboard.css";

/* ---------- VIDEO HELPERS ---------- */
// Converts YouTube links (watch / youtu.be / embed) into an embed link.
// Pass { muted: true } to get a silent, looping, controls-free preview URL.
const getEmbedUrl = (url, { muted = false } = {}) => {
  if (!url) return null;
  const yt = url.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/);
  if (!yt) return null;
  const id = yt[1];
  return `https://www.youtube.com/embed/${id}?autoplay=1&rel=0${
    muted ? `&mute=1&controls=0&loop=1&playlist=${id}` : ""
  }`;
};

// Full player: YouTube link in an iframe, anything else (mp4/webm) in a <video> tag.
// Video file illa na "coming soon" kaattum (black screen varaadhu).
function VideoPlayer({ url, title }) {
  const [failed, setFailed] = useState(false);
  const embed = getEmbedUrl(url);

  if (!url || failed) {
    return (
      <div
        style={{
          display: "grid",
          placeItems: "center",
          height: "100%",
          color: "#fff",
          textAlign: "center",
          padding: 16,
        }}
      >
        🎬 Video coming soon
      </div>
    );
  }

  return embed ? (
    <iframe
      src={embed}
      title={title}
      allow="autoplay; encrypted-media; picture-in-picture"
      allowFullScreen
    />
  ) : (
    <video src={url} controls autoPlay onError={() => setFailed(true)} />
  );
}

// Muted looping preview that plays while the mouse is over the card.
// Browsers only allow autoplay when the video is muted.
function HoverPreview({ url, title }) {
  const [failed, setFailed] = useState(false);
  const embed = getEmbedUrl(url, { muted: true });

  if (!url || failed) return null; // video illa na cover image appadiye irukkum

  return embed ? (
    <iframe
      className="hover-preview"
      src={embed}
      title={title}
      allow="autoplay; encrypted-media"
    />
  ) : (
    <video
      className="hover-preview"
      src={url}
      muted
      loop
      autoPlay
      playsInline
      onError={() => setFailed(true)}
    />
  );
}

// dietPlanData is imported from ../data/dietData.js

const DEFAULT_IMG =
  "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=900";

const handleImgError = (e) => {
  e.currentTarget.onerror = null;
  e.currentTarget.src = DEFAULT_IMG;
};

// Helper: 6 days x 6 videos easy ah ezhutha
const ex = (id, title, videoUrl, muscle, steps = [], image = DEFAULT_IMG) => ({
  id,
  title,
  image,
  videoUrl,
  sets: 3,
  reps: "10 - 12 Reps",
  duration: "10 Minutes",
  muscle,
  description: `${title} helps build ${muscle.toLowerCase()} strength and control.`,
  steps: steps.length
    ? steps
    : [
        "Set up with correct posture.",
        "Perform the movement slowly.",
        "Control the return.",
        "Repeat for all reps.",
      ],
});

/* ---------- MUSCLE BUILDING (ready) ---------- */
const weeklyPlan = {
  Mon: {
    focus: "Chest & Triceps Hypertrophy",
    exercises: [
      ex(101, "Flat Barbell Bench Press", "/videos/mon/bench-press.mp4", "Chest", [
        "Lie flat on the bench.",
        "Hold the barbell slightly wider than shoulder width.",
        "Lower the bar slowly towards your chest.",
        "Push the bar upward until your arms are extended.",
      ], "/images/mon/incline .png"),
      ex(102, "Incline Dumbbell Press", "/videos/mon/incline-press.mp4", "Upper Chest", [
        "Set the bench at an incline angle.",
        "Hold one dumbbell in each hand.",
        "Lower the dumbbells towards your upper chest.",
        "Push both dumbbells upward with control.",
      ], "/images/mon/incline-press.jpeg"),
      ex(103, "Standing Cable Fly", "/videos/mon/cable-fly.mp4", "Chest", [
        "Stand between the cable machine handles.",
        "Hold both handles with your arms open.",
        "Bring your hands together in front of your chest.",
        "Slowly return to the starting position.",
      ], "/images/mon/standing Cable Fly.jpeg"),
      ex(104, "Seated Dumbbell Shoulder Press", "/videos/mon/shoulder-press.mp4", "Shoulders", [
        "Sit upright with back support and dumbbells at shoulder height.",
        "Press the weights upward until arms are almost fully extended.",
        "Pause briefly at the top without banging the weights together.",
        "Lower under control back to ear level.",
      ], "/images/mon/seated Dumbbell shoulder press.jpeg"),
      ex(105, "Triceps Rope Pushdown", "/videos/mon/triceps-pushdown.mp4", "Triceps", [
        "Attach a rope to a high cable pulley.",
        "Keep elbows tucked tightly to your sides.",
        "Push downward and spread the rope apart at the bottom.",
        "Return slowly to 90-degree elbow flexion.",
      ], "/images/mon/Triceps Rope Pushdown.jpeg"),
      ex(106, "Parallel Bar Dips", "/videos/mon/dips.mp4", "Chest & Triceps", [
        "Grip the parallel bars and push yourself up to the starting position.",
        "Lean forward slightly to target the chest.",
        "Lower your body until elbows reach a 90-degree bend.",
        "Drive back up using your chest and triceps.",
      ], "/images/mon/parallel Bar Dips.jpeg"),
    ],
  },
  Tue: {
    focus: "Back & Biceps Strength",
    exercises: [
      ex(201, "Lat Pulldown", "/videos/tue/lat-pulldown.mp4", "Back", [], "/images/tue/lat pulldown.jpeg"),
      ex(202, "Seated Cable Row", "/videos/tue/cable-row.mp4", "Back", [], "/images/tue/Seated Cable Row.jpeg"),
      ex(203, "Barbell Row", "/videos/tue/barbell-row.mp4", "Back", [], "/images/tue/Barbell Row.jpeg"),
      ex(204, "Dumbbell Curl", "/videos/tue/dumbbell-curl.mp4", "Biceps", [], "/images/tue/Dumbbell Curl Biceps.jpeg"),
      ex(205, "Hammer Curl", "/videos/tue/hammer-curl.mp4", "Biceps", [], "/images/tue/Hammer Curl Biceps.jpeg"),
      ex(206, "Face Pull", "/videos/tue/face-pull.mp4", "Rear Delts", [], "/images/tue/Face Pull Rear Delts.jpeg"),
    ],
  },
  Wed: {
    focus: "Legs & Core",
    exercises: [
      ex(301, "Barbell Squat", "/videos/wed/squat.mp4", "Legs", [], "/images/wed/Barbell Squat Legs.jpeg"),
      ex(302, "Leg Press", "/videos/wed/leg-press.mp4", "Legs", [], "/images/wed/Leg Press Legs.jpeg"),
      ex(303, "Romanian Deadlift", "/videos/wed/rdl.mp4", "Hamstrings", [], "/images/wed/Romanian Deadlift Hamstrings.jpeg"),
      ex(304, "Leg Extension", "/videos/wed/leg-extension.mp4", "Quads", [], "/images/wed/Leg Extension Quads.jpeg"),
      ex(305, "Calf Raise", "/videos/wed/calf-raise.mp4", "Calves", [], "/images/wed/Calf Raise Calves.jpeg"),
      ex(306, "Plank", "/videos/wed/plank.mp4", "Core", [], "/images/wed/plank.jpeg"),
    ],
  },
  Thu: {
    focus: "Shoulders & Arms",
    exercises: [
      ex(401, "Overhead Press", "/videos/thu/overhead-press.mp4", "Shoulders", [], "/images/thu/Overhead Press.jpeg"),
      ex(402, "Lateral Raise", "/videos/thu/lateral-raise.mp4", "Shoulders", [], "/images/thu/Lateral Raise.jpeg"),
      ex(403, "Front Raise", "/videos/thu/front-raise.mp4", "Shoulders", [], "/images/thu/Front Raise.jpeg"),
      ex(404, "Skull Crusher", "/videos/thu/skull-crusher.mp4", "Triceps", [], "/images/thu/Skull Crusher.jpeg"),
      ex(405, "Barbell Curl", "/videos/thu/barbell-curl.mp4", "Biceps", [], "/images/thu/Barbell Curl.jpeg"),
      ex(406, "Shrugs", "/videos/thu/shrugs.mp4", "Traps", [], "/images/thu/Shrugs Traps.jpeg"),
    ],
  },
  Fri: {
    focus: "Full Body Conditioning",
    exercises: [
      ex(501, "Deadlift", "/videos/fri/deadlift.mp4", "Full Body", [], "/images/fri/Deadlift.jpeg"),
      ex(502, "Push Ups", "/videos/fri/push-ups.mp4", "Chest", [], "/images/fri/Push Ups.jpeg"),
      ex(503, "Pull Ups", "/videos/fri/pull-ups.mp4", "Back", [], "/images/fri/Pull Ups.jpeg"),
      ex(504, "Walking Lunges", "/videos/fri/lunges.mp4", "Legs", [], "/images/fri/Walking Lunges.jpeg"),
      ex(505, "Kettlebell Swing", "/videos/fri/kb-swing.mp4", "Full Body", [], "/images/fri/Kettlebell Swing.jpeg"),
      ex(506, "Burpees", "/videos/fri/burpees.mp4", "Full Body", [], "/images/fri/Burpees.jpeg"),
    ],
  },
  Sat: {
    focus: "Cardio & Mobility",
    exercises: [
      ex(601, "Treadmill Run", "/videos/sat/treadmill.mp4", "Cardio", [], "/images/sat/Treadmill Run.jpeg"),
      ex(602, "Rowing Machine", "/videos/sat/rowing.mp4", "Cardio", [], "/images/sat/Rowing Machine.jpeg"),
      ex(603, "Jump Rope", "/videos/sat/jump-rope.mp4", "Cardio", [], "/images/sat/Jump Rope.jpeg"),
      ex(604, "Mountain Climbers", "/videos/sat/mountain-climbers.mp4", "Core", [], "/images/sat/Mountain Climbers.jpeg"),
      ex(605, "Hip Mobility Flow", "/videos/sat/hip-mobility.mp4", "Mobility", [], "/images/sat/Hip Mobility Flow.jpeg"),
      ex(606, "Full Body Stretch", "/videos/sat/stretch.mp4", "Mobility", [], "/images/sat/Full Body Stretch.jpeg"),
    ],
  },
  Sun: { focus: "Recovery & Rest", exercises: [] },
};



const allPlans = {
  muscle_building: weeklyPlan,
  fat_loss: fatLossPlan,
  strength_training: strengthPlan,
};


const GOAL_TO_PLAN = {
  bulking: "muscle_building",
  weightLoss: "fat_loss",
  strength: "strength_training",
};

const PLAN_BUTTONS = [
  { goal: "bulking", label: "💪 Muscle Building" },
  { goal: "weightLoss", label: "🔥 Fat Loss" },
  { goal: "strength", label: "🏋️ Strength Training" },
];

const days = [
  ["Mon", "Day 01"],
  ["Tue", "Day 02"],
  ["Wed", "Day 03"],
  ["Thu", "Day 04"],
  ["Fri", "Day 05"],
  ["Sat", "Day 06"],
  ["Sun", "Rest"],
];

const WEEK_DAYS = days.map(([day]) => day);

const buildEmptyWeeklyWater = () =>
  WEEK_DAYS.reduce((acc, day) => {
    acc[day] = { intake: 0, target: null };
    return acc;
  }, {});

const normalizeDayWaterEntry = (entry) => {
  const rawIntake = Number(entry?.intake);
  const intake =
    !Number.isNaN(rawIntake) && rawIntake >= 0
      ? Math.min(Math.round(rawIntake), 10000)
      : 0;
  const rawTarget = entry?.target;
  const parsedTarget = rawTarget === null || rawTarget === undefined ? null : Number(rawTarget);
  const target =
    parsedTarget !== null && !Number.isNaN(parsedTarget) && parsedTarget >= 500
      ? Math.min(Math.round(parsedTarget), 10000)
      : null;
  return { intake, target };
};

const MENU_PATHS = {
  Dashboard: "/dashboard",
  "My Workouts": "/workouts",
  "My Diet Plan": "/diet-plan",
  "Membership & Payments": "/membership",
};

const PATH_TO_MENU = {
  "/dashboard": "Dashboard",
  "/workouts": "My Workouts",
  "/diet-plan": "My Diet Plan",
  "/membership": "Membership & Payments",
};

function MemberDashboard({ initialMenu = "Dashboard" }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeMenu, setActiveMenu] = useState(
    () => PATH_TO_MENU[location.pathname] || initialMenu
  );

  useEffect(() => {
    const matched = PATH_TO_MENU[location.pathname];
    if (matched) {
      setActiveMenu(matched);
      setSelectedWorkout(null);
      setPlayingId(null);
      setHoverId(null);
      setDetailPlaying(false);
    }
  }, [location.pathname]);
  const [activeDay, setActiveDay] = useState("Mon");
  const [activeDietDay, setActiveDietDay] = useState("Mon");
  const [selectedWorkout, setSelectedWorkout] = useState(null);
  const [completed, setCompleted] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [playingId, setPlayingId] = useState(null); // full video playing inside a card
  const [hoverId, setHoverId] = useState(null); // card currently under the mouse (preview)
  const [detailPlaying, setDetailPlaying] = useState(false); // video on detail page

  // Assigned goal = user onboarding la select pannadhu (priority plan)
  const [selectedGoal, setSelectedGoal] = useState(() => {
    const saved = localStorage.getItem("fitguide-goal");
    if (["bulking", "weightLoss", "strength"].includes(saved)) {
      return saved;
    }

    try {
      const user = JSON.parse(localStorage.getItem("fitguideCurrentUser") || "{}");
      const raw = user?.fitnessProfile?.goal || user?.goal;
      if (raw === "muscle-building") return "bulking";
      if (raw === "fat-loss") return "weightLoss";
      if (["bulking", "weightLoss", "strength"].includes(raw)) return raw;
    } catch {
      // ignore
    }

    return "bulking";
  });

  // ---------- WORKOUT PLAN DROPDOWN ----------
  // workoutGoal = ippo workouts page la paakkura plan. Default = assigned plan.
  const [workoutGoal, setWorkoutGoal] = useState(selectedGoal);
  const [planMenuOpen, setPlanMenuOpen] = useState(false);
  const planMenuRef = useRef(null);

  // Assigned goal maarina (backend fetch / onboarding) workout view um adhukku maarum
  useEffect(() => {
    setWorkoutGoal(selectedGoal);
  }, [selectedGoal]);

  // Dropdown veliya click pannina close aagum
  useEffect(() => {
    const onDocClick = (e) => {
      if (planMenuRef.current && !planMenuRef.current.contains(e.target)) {
        setPlanMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  // Assigned plan first, matha 2 optional
  const orderedPlans = [
    ...PLAN_BUTTONS.filter((p) => p.goal === selectedGoal),
    ...PLAN_BUTTONS.filter((p) => p.goal !== selectedGoal),
  ];
  const currentPlanButton =
    PLAN_BUTTONS.find((p) => p.goal === workoutGoal) || orderedPlans[0];

  const handlePickWorkoutPlan = (goal) => {
    setWorkoutGoal(goal);
    setActiveDay("Mon");
    setSelectedWorkout(null);
    setPlayingId(null);
    setHoverId(null);
    setDetailPlaying(false);
    setPlanMenuOpen(false);
  };

  const [selectedDiet, setSelectedDiet] = useState(() => {
    const saved = localStorage.getItem("fitguide-diet");

    return ["vegetarian", "non-vegetarian"].includes(saved)
      ? saved
      : "vegetarian";
  });

  const [workoutTiming, setWorkoutTiming] = useState(() => {
    return localStorage.getItem("fitguide-workout-timing") || "evening";
  });

  const [selectedMealOptions, setSelectedMealOptions] = useState({});
  const [hoveredMealOptions, setHoveredMealOptions] = useState({});

  const handleWorkoutTimingChange = (timing) => {
    setWorkoutTiming(timing);
    localStorage.setItem("fitguide-workout-timing", timing);
  };

  const handleSelectMealOption = (mealKey, optionIndex) => {
    setSelectedMealOptions((prev) => ({
      ...prev,
      [mealKey]: optionIndex,
    }));
  };

  const handleCycleOption = (mealKey, totalOptions) => {
    setSelectedMealOptions((prev) => {
      const current = prev[mealKey] || 0;
      return {
        ...prev,
        [mealKey]: (current + 1) % totalOptions,
      };
    });
  };

  const handleHoverMealOption = (mealKey, optionIndex) => {
    setHoveredMealOptions((prev) => {
      const next = { ...prev };
      if (optionIndex === undefined) {
        delete next[mealKey];
      } else {
        next[mealKey] = optionIndex;
      }
      return next;
    });
  };

  // Current logged in user
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem("fitguideCurrentUser");
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn("Could not parse current user:", e);
    }
    return {
      name: "Guest Member",
      email: "guest@fitguide.com",
      phone: "+91 98765 43210",
      plan: "Quarterly Membership",
      id: "001",
    };
  });

  // Per-Day-of-Week Water Intake Tracking & Storage (Mon-Sun)
  const waterStorageKey = `fitguide-water-weekly-${currentUser?.id ?? "guest"}`;

  const getTodayDateStr = () => new Date().toISOString().slice(0, 10);
  const getTodayWeekday = () =>
    ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][new Date().getDay()];

  const [weeklyWater, setWeeklyWater] = useState(() => {
    const base = buildEmptyWeeklyWater();
    try {
      const savedWeekly = JSON.parse(localStorage.getItem(waterStorageKey) || "null");
      if (savedWeekly && typeof savedWeekly === "object") {
        WEEK_DAYS.forEach((day) => {
          if (savedWeekly[day]) {
            base[day] = normalizeDayWaterEntry(savedWeekly[day]);
          }
        });
        return base;
      }

      // Migrate legacy single-day water tracker into today's weekday if present
      const legacyTracker = JSON.parse(localStorage.getItem("fitguide-water-tracker") || "{}");
      const legacyTarget = parseInt(localStorage.getItem("fitguide-water-target"), 10);
      const todayDay = getTodayWeekday();
      if (legacyTracker && legacyTracker.date === getTodayDateStr() && typeof legacyTracker.amount === "number") {
        base[todayDay].intake = Math.min(Math.max(Math.round(legacyTracker.amount), 0), 10000);
      }
      if (legacyTarget && !Number.isNaN(legacyTarget) && legacyTarget >= 500) {
        base[todayDay].target = Math.min(legacyTarget, 10000);
      }
      return base;
    } catch {
      // fallback to empty weekly map
    }
    return base;
  });

  const defaultWaterTarget =
    selectedGoal === "bulking"
      ? 3500
      : selectedGoal === "strength"
        ? 4000
        : 3000;

  const currentDayWater = weeklyWater[activeDietDay] || { intake: 0, target: null };
  const waterIntake = currentDayWater.intake;
  const waterTarget = currentDayWater.target ?? defaultWaterTarget;

  const [isEditingTarget, setIsEditingTarget] = useState(false);
  const [customTargetInput, setCustomTargetInput] = useState(waterTarget);

  const [isEditingIntake, setIsEditingIntake] = useState(false);
  const [directIntakeInput, setDirectIntakeInput] = useState(waterIntake);

  const [customAddInput, setCustomAddInput] = useState("");

  const updateDayWater = (day, updater) => {
    setWeeklyWater((prev) => {
      const existing = prev[day] || { intake: 0, target: null };
      const updatedEntry = normalizeDayWaterEntry(updater(existing));
      const nextWeekly = { ...prev, [day]: updatedEntry };
      localStorage.setItem(waterStorageKey, JSON.stringify(nextWeekly));

      if (typeof currentUser?.id === "number") {
        api
          .saveDayWaterIntake(
            currentUser.id,
            day,
            updatedEntry.intake,
            updatedEntry.target ?? defaultWaterTarget
          )
          .catch(() => { });
      }
      return nextWeekly;
    });
  };

  const handleSelectDietDay = (day) => {
    setActiveDietDay(day);
    const nextDayEntry = weeklyWater[day] || { intake: 0, target: null };
    setCustomTargetInput(nextDayEntry.target ?? defaultWaterTarget);
    setDirectIntakeInput(nextDayEntry.intake || 0);
    setIsEditingTarget(false);
    setIsEditingIntake(false);
  };

  const handleSaveTarget = (newTarget) => {
    if (!newTarget || isNaN(newTarget) || newTarget < 500) return;
    const clamped = Math.min(Math.max(Math.round(newTarget), 500), 10000);
    updateDayWater(activeDietDay, (entry) => ({ ...entry, target: clamped }));
    setCustomTargetInput(clamped);
    setIsEditingTarget(false);
  };

  const handleSetExactIntake = (amount) => {
    if (isNaN(amount) || amount < 0) return;
    const clamped = Math.min(Math.max(Math.round(amount), 0), 10000);
    updateDayWater(activeDietDay, (entry) => ({ ...entry, intake: clamped }));
    setDirectIntakeInput(clamped);
    setIsEditingIntake(false);
  };

  const handleAddCustomAmount = () => {
    const parsed = parseInt(customAddInput, 10);
    if (!parsed || isNaN(parsed) || parsed <= 0) return;
    handleAddWater(parsed);
    setCustomAddInput("");
  };

  const handleAddWater = (delta) => {
    updateDayWater(activeDietDay, (entry) => ({
      ...entry,
      intake: Math.max(0, Math.min((entry.intake || 0) + delta, 10000)),
    }));
  };

  const handleSetGlasses = (glassCount) => {
    const nextVal = Math.min(glassCount * 250, 10000);
    updateDayWater(activeDietDay, (entry) => ({ ...entry, intake: nextVal }));
  };

  const handleResetWater = () => {
    updateDayWater(activeDietDay, (entry) => ({ ...entry, intake: 0 }));
  };

  const waterPercentage = Math.min(Math.round((waterIntake / waterTarget) * 100), 100);
  const weeklyTotalWater = WEEK_DAYS.reduce(
    (sum, day) => sum + (weeklyWater[day]?.intake || 0),
    0
  );
  const formatWaterMini = (ml) =>
    ml >= 1000 ? `${Number((ml / 1000).toFixed(2))}L` : `${ml}ml`;

  // Fetch updated user details & weekly water intake from backend if available
  useEffect(() => {
    if (currentUser?.id && typeof currentUser.id === "number") {
      api.getUser(currentUser.id)
        .then((fresh) => {
          if (fresh && !fresh.error) {
            setCurrentUser((prev) => ({ ...prev, ...fresh }));
            if (fresh.fitnessProfile?.goal) {
              const mappedGoal =
                fresh.fitnessProfile.goal === "muscle-building"
                  ? "bulking"
                  : fresh.fitnessProfile.goal === "fat-loss"
                    ? "weightLoss"
                    : fresh.fitnessProfile.goal;
              if (["bulking", "weightLoss", "strength"].includes(mappedGoal)) {
                setSelectedGoal(mappedGoal);
                localStorage.setItem("fitguide-goal", mappedGoal);
              }
            }
            if (
              fresh.fitnessProfile?.diet &&
              ["vegetarian", "non-vegetarian"].includes(fresh.fitnessProfile.diet)
            ) {
              setSelectedDiet(fresh.fitnessProfile.diet);
              localStorage.setItem("fitguide-diet", fresh.fitnessProfile.diet);
            }
          }
        })
        .catch(() => { });

      api.getWeeklyWaterIntake(currentUser.id)
        .then((res) => {
          if (res?.days && Object.keys(res.days).length > 0) {
            setWeeklyWater((prev) => {
              const merged = { ...prev };
              WEEK_DAYS.forEach((day) => {
                if (res.days[day]) {
                  merged[day] = normalizeDayWaterEntry(res.days[day]);
                }
              });
              localStorage.setItem(waterStorageKey, JSON.stringify(merged));
              return merged;
            });
          }
        })
        .catch(() => { });
    }
  }, [currentUser?.id, waterStorageKey]);

  const handleDietChange = (dietType) => {
    setSelectedDiet(dietType);
    localStorage.setItem("fitguide-diet", dietType);
    if (currentUser?.id && typeof currentUser.id === "number") {
      api.updateFitnessProfile(currentUser.id, selectedGoal, dietType).catch(() => { });
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("fitguideCurrentUser");
    navigate("/login");
  };

  const userInitials = (currentUser?.name || "M")
    .trim()
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const memberId =
    currentUser?.memberId ||
    `FITGUIDE-${String(currentUser?.id || 1).padStart(3, "0")}`;

  const userPlanName =
    currentUser?.plan ||
    currentUser?.membership?.plan_name ||
    "Quarterly Membership";

  const isAnnual =
    userPlanName.toLowerCase().includes("annual") ||
    userPlanName.toLowerCase().includes("12");
  const isHalfYearly =
    userPlanName.toLowerCase().includes("half") ||
    userPlanName.toLowerCase().includes("6");
  const isQuarterly =
    userPlanName.toLowerCase().includes("quarterly") ||
    userPlanName.toLowerCase().includes("3");

  const durationStr = isAnnual
    ? "12 Months"
    : isHalfYearly
      ? "6 Months"
      : isQuarterly
        ? "3 Months"
        : "1 Month";
  const feeAmount =
    currentUser?.amount ||
    (isAnnual ? 11999 : isHalfYearly ? 6999 : isQuarterly ? 3999 : 1499);
  const gstAmount = Math.round(feeAmount * 0.18);
  const totalAmount = feeAmount + gstAmount;

  const now = new Date();
  const startDateStr = now.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const expiryDateObj = new Date();
  if (isAnnual) {
    expiryDateObj.setFullYear(expiryDateObj.getFullYear() + 1);
  } else if (isHalfYearly) {
    expiryDateObj.setMonth(expiryDateObj.getMonth() + 6);
  } else if (isQuarterly) {
    expiryDateObj.setMonth(expiryDateObj.getMonth() + 3);
  } else {
    expiryDateObj.setMonth(expiryDateObj.getMonth() + 1);
  }
  const expiryDateStr = expiryDateObj.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const paymentMethodStr =
    currentUser?.paymentMethod || "UPI / Google Pay (PhonePe)";

  const basePlan =
    dietPlanData[selectedGoal]?.[selectedDiet] ||
    dietPlanData.bulking.vegetarian;

  const rawMeals =
    basePlan.days?.[activeDietDay] ||
    basePlan.meals ||
    [];

  // Adjust timing and sequence dynamically based on workoutTiming (morning vs evening)
  const currentMeals = rawMeals
    .map((meal) => {
      if (workoutTiming === "morning") {
        if (meal.mealType === "Pre-Workout") {
          return { ...meal, time: "06:15 AM - 06:45 AM", sortOrder: 1 };
        }
        if (meal.mealType === "Post-Workout") {
          return { ...meal, time: "08:15 AM - 08:45 AM", sortOrder: 2 };
        }
        if (meal.mealType === "Breakfast") {
          return { ...meal, time: "09:15 AM - 09:45 AM", sortOrder: 3 };
        }
        if (meal.mealType === "Lunch") {
          return { ...meal, sortOrder: 4 };
        }
        if (meal.mealType === "Dinner") {
          return { ...meal, sortOrder: 5 };
        }
      } else {
        // Evening timing
        if (meal.mealType === "Breakfast") return { ...meal, sortOrder: 1 };
        if (meal.mealType === "Lunch") return { ...meal, sortOrder: 2 };
        if (meal.mealType === "Pre-Workout") return { ...meal, sortOrder: 3 };
        if (meal.mealType === "Post-Workout") return { ...meal, sortOrder: 4 };
        if (meal.mealType === "Dinner") return { ...meal, sortOrder: 5 };
      }
      return { ...meal, sortOrder: 3 };
    })
    .sort((a, b) => a.sortOrder - b.sortOrder);

  const dayFocus =
    basePlan.weeklyFocus?.[activeDietDay] ||
    basePlan.focus;

  const currentDietPlan = {
    ...basePlan,
    focus: dayFocus,
    meals: currentMeals,
  };

  // Workouts page: dropdown la select pannina plan
  const activePlanKey = GOAL_TO_PLAN[workoutGoal];
  const planMissing = !allPlans[activePlanKey];
  const activePlan = allPlans[activePlanKey] || weeklyPlan;
  const dayPlan = activePlan[activeDay] || { focus: "Assigned Training Schedule", exercises: [] };
  const dayWorkouts = dayPlan.exercises;

  // Dashboard overview: eppavum user oda assigned plan
  const assignedPlan = allPlans[GOAL_TO_PLAN[selectedGoal]] || weeklyPlan;

  const membershipPackages = [
    { name: "1 Month", price: "₹1,499", badge: "1 Month" },
    { name: "3 Months", price: "₹3,999", badge: "3 Months" },
    { name: "6 Months", price: "₹6,999", badge: "6 Months" },
    { name: "12 Months", price: "₹11,999", badge: "12 Months" },
  ];

  const paymentHistory = [
    {
      receipt: `FG-ROC-${now.getFullYear()}-${String(currentUser?.id || 8841).padStart(4, "0")}`,
      packageName: userPlanName,
      date: `${startDateStr}, 10:45 AM`,
      method: paymentMethodStr,
      amount: feeAmount,
      gst: gstAmount,
      total: totalAmount,
      status: "Paid",
      customer: {
        name: currentUser?.name || "Member",
        phone: currentUser?.phone || "+91 98765 43210",
        email: currentUser?.email || "member@example.com",
        memberId: memberId,
      },
      startDate: startDateStr,
      expiryDate: expiryDateStr,
      duration: durationStr,
      transactionId: `TXN-${now.getFullYear()}-${String(currentUser?.id || 8841).padStart(4, "0")}`,
      paymentType: paymentMethodStr,
    },
  ];

  const latestReceipt = paymentHistory[0];
  const [viewReceipt, setViewReceipt] = useState(null);

  // ---------- DASHBOARD OVERVIEW (calorie + BMI calculator) ----------
  const SHORT_DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const [dashHeight, setDashHeight] = useState(() => localStorage.getItem("fitguide-height") || "170");
  const [dashWeight, setDashWeight] = useState(() => localStorage.getItem("fitguide-weight") || "70");
  const [dashDay, setDashDay] = useState(() => SHORT_DAYS[new Date().getDay()]);

  const handleDashHeight = (e) => {
    setDashHeight(e.target.value);
    localStorage.setItem("fitguide-height", e.target.value);
  };

  const handleDashWeight = (e) => {
    setDashWeight(e.target.value);
    localStorage.setItem("fitguide-weight", e.target.value);
  };

  // Estimate: adult aged 25, light activity (Mifflin-St Jeor x 1.375)
  const dashH = parseFloat(dashHeight);
  const dashW = parseFloat(dashWeight);
  const dashValid = dashH >= 50 && dashH <= 272 && dashW >= 10 && dashW <= 500;
  const dashBmiValue = dashValid ? dashW / Math.pow(dashH / 100, 2) : null;
  const dashBmi = dashBmiValue ? dashBmiValue.toFixed(1) : null;
  const dashBmiLabel = !dashBmiValue
    ? "Enter values"
    : dashBmiValue < 18.5
      ? "Underweight"
      : dashBmiValue < 25
        ? "Healthy"
        : dashBmiValue < 30
          ? "Overweight"
          : "Obese";
  const dashCalories = dashValid
    ? Math.round(((10 * dashW + 6.25 * dashH - 5 * 25 + 5) * 1.375) / 10) * 10
    : null;
  const dashFocus = assignedPlan[dashDay];

  const menuItems = [
    { name: "Dashboard", icon: <FiGrid /> },
    { name: "My Workouts", icon: <FiActivity /> },
    { name: "My Diet Plan", icon: <FiCoffee /> },
    { name: "Membership & Payments", icon: <FiCreditCard /> },
  ];

  const toggleComplete = (id) => {
    setCompleted((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const openWorkout = (workout) => {
    setSelectedWorkout(workout);
    setDetailPlaying(false);
    setHoverId(null);
  };

  const goBack = () => {
    setSelectedWorkout(null);
    setDetailPlaying(false);
  };

  return (
    <div className="member-dashboard">

      {/* SIDEBAR */}
      <aside className={`dashboard-sidebar ${menuOpen ? "show-sidebar" : ""}`}>

        <div className="dashboard-logo">
          <span>Fɪ</span> FITGUIDE

          <button
            className="close-menu"
            onClick={() => setMenuOpen(false)}
          >
            <FiX />
          </button>
        </div>

        <div className="sidebar-section">
          MEMBER PORTAL / Dashboard
        </div>

        <nav className="sidebar-menu">
          {menuItems.map((item) => (
            <button
              key={item.name}
              className={
                activeMenu === item.name
                  ? "menu-item selected"
                  : "menu-item"
              }
              onClick={() => {
                setActiveMenu(item.name);
                navigate(MENU_PATHS[item.name] || "/dashboard");
                setSelectedWorkout(null);
                setPlayingId(null);
                setHoverId(null);
                setDetailPlaying(false);
                setMenuOpen(false);
              }}
            >
              {item.icon}
              <span>{item.name}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <button className="menu-item">
            <FiUser />
            <span>{currentUser.name}</span>
          </button>

          <button className="logout-button" onClick={handleLogout}>
            <FiLogOut />
            Logout
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="dashboard-main">

        {/* HEADER */}
        <header className="dashboard-header">

          <button
            className="mobile-menu"
            onClick={() => setMenuOpen(true)}
          >
            <FiMenu />
          </button>

          <div className="portal-label">
            MEMBER PORTAL / <span>{activeMenu}</span>
          </div>

          <div className="header-actions">
            <button className="public-site" onClick={() => navigate("/")}>
              ↗ Public Site
            </button>

            <button className="icon-button">
              <FiBell />
            </button>

            <div className="profile-avatar">{userInitials}</div>
          </div>

        </header>

        {/* WORKOUT DETAIL SCREEN */}
        {selectedWorkout ? (

          <section className="workout-detail">

            <button className="back-button" onClick={goBack}>
              <FiArrowLeft />
              Back to My Workouts
            </button>

            <div className="detail-heading">
              <div>
                <span className="section-label">
                  {activeDay.toUpperCase()} WORKOUT / EXERCISE DETAILS
                </span>

                <h1>{selectedWorkout.title}</h1>

                <p>{selectedWorkout.description}</p>
              </div>

              <span className="muscle-badge">
                {selectedWorkout.muscle}
              </span>
            </div>

            <div className="detail-grid">

              {/* VIDEO / IMAGE */}
              <div className="detail-image-card">

                <div className="detail-image">
                  {detailPlaying ? (
                    <VideoPlayer
                      url={selectedWorkout.videoUrl}
                      title={selectedWorkout.title}
                    />
                  ) : (
                    <>
                      <img
                        src={selectedWorkout.image}
                        alt={selectedWorkout.title}
                        onError={handleImgError}
                      />

                      <button
                        className="detail-play-button"
                        onClick={() => setDetailPlaying(true)}
                      >
                        <FiPlay />
                      </button>

                      <span className="demo-label">
                        EXERCISE DEMO
                      </span>
                    </>
                  )}
                </div>

                <div className="detail-stats">

                  <div>
                    <FiActivity />
                    <span>Sets</span>
                    <strong>{selectedWorkout.sets}</strong>
                  </div>

                  <div>
                    <FiCheckCircle />
                    <span>Reps</span>
                    <strong>{selectedWorkout.reps}</strong>
                  </div>

                  <div>
                    <FiClock />
                    <span>Duration</span>
                    <strong>{selectedWorkout.duration}</strong>
                  </div>

                </div>

              </div>

              {/* INSTRUCTIONS */}
              <div className="instruction-card">

                <span className="section-label">
                  WORKOUT GUIDE
                </span>

                <h2>How to Perform</h2>

                <div className="instruction-list">
                  {selectedWorkout.steps.map((step, index) => (
                    <div className="instruction-item" key={index}>
                      <span>{index + 1}</span>
                      <p>{step}</p>
                    </div>
                  ))}
                </div>

                <button
                  className={
                    completed.includes(selectedWorkout.id)
                      ? "complete-button completed"
                      : "complete-button"
                  }
                  onClick={() => toggleComplete(selectedWorkout.id)}
                >
                  <FiCheckCircle />
                  {completed.includes(selectedWorkout.id)
                    ? "Workout Completed"
                    : "Mark as Completed"}
                </button>

              </div>

            </div>

          </section>

        ) : activeMenu === "My Workouts" ? (

          /* MY WORKOUTS MAIN SCREEN */
          <section className="workout-content">

            <span className="section-label">
              ASSIGNED TRAINING SCHEDULE
            </span>

            <h1>MY WEEKLY WORKOUTS</h1>

            {/* PLAN DROPDOWN: assigned plan first, matha rendu optional */}
            <div className="plan-dropdown" ref={planMenuRef}>
              <button
                type="button"
                className="plan-dropdown-trigger"
                onClick={() => setPlanMenuOpen((open) => !open)}
                aria-haspopup="listbox"
                aria-expanded={planMenuOpen}
              >
                <span className="plan-dropdown-current">
                  {currentPlanButton.label}
                  {workoutGoal === selectedGoal && (
                    <em className="plan-badge">Your Plan</em>
                  )}
                </span>
                <FiChevronDown
                  className={planMenuOpen ? "plan-chevron open" : "plan-chevron"}
                />
              </button>

              {planMenuOpen && (
                <div className="plan-dropdown-menu" role="listbox">
                  {orderedPlans.map((p) => (
                    <button
                      type="button"
                      role="option"
                      aria-selected={workoutGoal === p.goal}
                      key={p.goal}
                      className={
                        workoutGoal === p.goal
                          ? "plan-dropdown-item active"
                          : "plan-dropdown-item"
                      }
                      onClick={() => handlePickWorkoutPlan(p.goal)}
                    >
                      <span>{p.label}</span>
                      {p.goal === selectedGoal ? (
                        <em className="plan-badge">Your Plan</em>
                      ) : (
                        <em className="plan-badge optional">Optional</em>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {planMissing && (
              <p className="workout-description" style={{ color: "#f59e0b" }}>
                ⚠️ This plan is not found in workout_plans.json. Showing Muscle Building for now.
              </p>
            )}

            <p className="workout-description">
              Assigned strictly by your trainer. Follow sets,
              reps, and video technique cues.
            </p>

            {/* WEEKLY DAYS */}
            <div className="weekly-schedule">

              {days.map(([day, label]) => (
                <button
                  key={day}
                  className={
                    activeDay === day
                      ? "day-card active-day"
                      : "day-card"
                  }
                  onClick={() => {
                    setActiveDay(day);
                    setPlayingId(null);
                    setHoverId(null);
                  }}
                >
                  <strong>{day}</strong>
                  <span>{label}</span>
                </button>
              ))}

            </div>

            {/* FOCUS CARD */}
            <div className="focus-card">

              <div className="calendar-icon">
                <FiCalendar />
              </div>

              <div className="focus-details">
                <small>
                  {activeDay.toUpperCase()} FOCUS
                </small>

                <h2>{dayPlan.focus}</h2>
              </div>

              <span className="exercise-count">
                {dayWorkouts.length === 0
                  ? "Rest Day"
                  : `${dayWorkouts.length} Exercises Assigned`}
              </span>

            </div>

            {/* EXERCISE CARDS */}
            {dayWorkouts.length === 0 ? (

              <div className="rest-message">
                <FiCoffee />
                <h2>{activeDay} is Rest & Recovery Day</h2>
                <p>No workout videos or exercises scheduled today. Focus on hydration, light stretching, and complete muscle recovery.</p>
              </div>

            ) : (

              <div className="workout-grid">

                {dayWorkouts.map((workout) => (

                  <div className="exercise-card" key={workout.id}>

                    {/* Hover here -> muted preview plays. Click play -> full video. */}
                    <div
                      className={
                        hoverId === workout.id || playingId === workout.id
                          ? "exercise-image is-playing"
                          : "exercise-image"
                      }
                      onMouseEnter={() => setHoverId(workout.id)}
                      onMouseLeave={() => setHoverId(null)}
                      onClick={() => openWorkout(workout)}
                    >

                      {playingId === workout.id ? (
                        <VideoPlayer
                          url={workout.videoUrl}
                          title={workout.title}
                        />
                      ) : (
                        <>
                          <img
                            src={workout.image}
                            alt={workout.title}
                            onError={handleImgError}
                          />

                          {hoverId === workout.id && (
                            <HoverPreview
                              url={workout.videoUrl}
                              title={workout.title}
                            />
                          )}

                          {/* Preview play aagum pothu play button hide */}
                          {hoverId !== workout.id && (
                            <button
                              className="play-button"
                              onClick={(e) => {
                                e.stopPropagation();
                                openWorkout(workout);
                              }}
                            >
                              <FiPlay />
                            </button>
                          )}
                        </>
                      )}

                    </div>

                    <div className="exercise-details">

                      <h3>{workout.title}</h3>

                      <div className="exercise-stats">

                        <div>
                          <small>Sets</small>
                          <strong>{workout.sets}</strong>
                        </div>

                        <div>
                          <small>Reps</small>
                          <strong>{workout.reps}</strong>
                        </div>

                      </div>

                      <button
                        className="view-workout"
                        onClick={() => openWorkout(workout)}
                      >
                        <FiPlay />
                        VIEW TODAY'S WORKOUT
                      </button>

                    </div>

                  </div>

                ))}

              </div>

            )}

          </section>

        ) : activeMenu === "My Diet Plan" ? (

          <section className="diet-plan-content">
            <span className="section-label">MEMBER PORTAL</span>

            <div className="diet-plan-header">
              <div>
                <h1>MY DIET PLAN</h1>
                <p className="diet-plan-description">
                  Personalized daily nutrition based on the fitness goal you selected during onboarding.
                </p>
              </div>
            </div>

            {/* ASSIGNED GOAL SUMMARY (FROM ONBOARDING / LOGIN) */}
            <div className="diet-selection-section">
              <div className="assigned-goal-card">
                <div className="assigned-goal-info">
                  <span className="assigned-label">ASSIGNED FITNESS GOAL</span>
                  <h2>
                    {selectedGoal === "bulking"
                      ? "💪 Muscle Building & Hypertrophy"
                      : selectedGoal === "weightLoss"
                        ? "🔥 Fat Loss & Calorie Deficit"
                        : "🏋️ Strength & Peak Performance"}
                  </h2>
                  <p>
                    {selectedGoal === "bulking"
                      ? "Your daily meals are calibrated in a clean calorie surplus with high protein to build lean muscle mass."
                      : selectedGoal === "weightLoss"
                        ? "Your daily meals are structured in a controlled calorie deficit with high fiber to burn fat and preserve lean muscle."
                        : "Your daily meals are packed with dense whole foods and clean carbs to maximize compound lift power."}
                  </p>
                </div>
                <button
                  type="button"
                  className="change-goal-link"
                  onClick={() => navigate("/onboarding")}
                >
                  Change Goal ↗
                </button>
              </div>

              {/* FOOD PREFERENCE & WORKOUT TIMING */}
              <div className="diet-controls-flex">
                <div className="diet-control-block">
                  <h3>Select Food Preference</h3>
                  <div className="diet-toggle-row">
                    <button
                      type="button"
                      className={
                        selectedDiet === "vegetarian"
                          ? "diet-toggle active"
                          : "diet-toggle"
                      }
                      onClick={() => handleDietChange("vegetarian")}
                    >
                      🌱 Vegetarian
                    </button>

                    <button
                      type="button"
                      className={
                        selectedDiet === "non-vegetarian"
                          ? "diet-toggle active"
                          : "diet-toggle"
                      }
                      onClick={() => handleDietChange("non-vegetarian")}
                    >
                      🍗 Non-Vegetarian
                    </button>
                  </div>
                </div>

                <div className="diet-control-block">
                  <h3>Workout Training Window</h3>
                  <div className="diet-toggle-row">
                    <button
                      type="button"
                      className={
                        workoutTiming === "evening"
                          ? "diet-toggle active"
                          : "diet-toggle"
                      }
                      onClick={() => handleWorkoutTimingChange("evening")}
                    >
                      <FiMoon style={{ marginRight: 6 }} /> Evening Workout (4:30 PM Pre / 7:00 PM Post)
                    </button>

                    <button
                      type="button"
                      className={
                        workoutTiming === "morning"
                          ? "diet-toggle active"
                          : "diet-toggle"
                      }
                      onClick={() => handleWorkoutTimingChange("morning")}
                    >
                      <FiSun style={{ marginRight: 6 }} /> Morning Workout (6:15 AM Pre / 8:15 AM Post)
                    </button>
                  </div>
                </div>
              </div>
            </div>


            {/* WEEKLY DIET DAYS */}
            <div className="weekly-schedule">
              {days.map(([day, label]) => {
                const dayEntry = weeklyWater[day] || { intake: 0, target: null };
                const dayIntake = dayEntry.intake || 0;
                const dayTarget = dayEntry.target ?? defaultWaterTarget;
                const goalMet = dayIntake >= dayTarget;
                return (
                  <button
                    type="button"
                    key={day}
                    className={
                      activeDietDay === day
                        ? "day-card active-day"
                        : "day-card"
                    }
                    onClick={() => handleSelectDietDay(day)}
                  >
                    <strong>{day}</strong>
                    <span>{label}</span>
                    <span className={`day-water-mini ${goalMet ? "goal-met" : ""}`}>
                      <FiDroplet /> {formatWaterMini(dayIntake)}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* SUNDAY RECOVERY NOTE */}
            {activeDietDay === "Sun" && (
              <div className="rest-message" style={{ margin: "1rem 0" }}>
                <FiCoffee />
                <h2>Sunday: Rest &amp; Nutrition Recovery</h2>
                <p>
                  Hydration and cellular recovery day. Drink 3–4 liters of water, maintain steady protein intake, and allow your digestive system and muscles to recharge.
                </p>
              </div>
            )}

            <div className="diet-focus-card">
              <div className="calendar-icon diet-icon">
                <FiCoffee />
              </div>

              <div className="focus-details diet-focus-details">
                <small>
                  {activeDietDay.toUpperCase()} SCHEDULE &bull;{" "}
                  {selectedGoal === "bulking"
                    ? "BULKING PLAN"
                    : selectedGoal === "weightLoss"
                      ? "WEIGHT LOSS PLAN"
                      : "STRENGTH TRAINING PLAN"}
                  {" / "}
                  {currentDietPlan.label.toUpperCase()}
                </small>

                <h2>{currentDietPlan.focus}</h2>
              </div>

              <span className="diet-plan-note">{currentDietPlan.description}</span>
            </div>

            {/* DAILY WATER & HYDRATION TRACKER */}
            <div className="water-tracker-card">
              <div className="water-tracker-top">
                <div className="water-title-wrap">
                  <div className="water-icon-circle">
                    <FiDroplet />
                  </div>
                  <div>
                    <span className="water-badge">
                      {activeDietDay.toUpperCase()} HYDRATION TRACKER
                    </span>
                    <div className="water-header-with-actions">
                      <h3>
                        {(waterIntake / 1000).toFixed(2)}L{" "}
                        <span className="water-target-label">
                          / {(waterTarget / 1000).toFixed(1)}L Goal
                        </span>
                      </h3>
                      <div className="water-tool-buttons">
                        <button
                          type="button"
                          className={`water-tool-btn ${isEditingTarget ? "active" : ""}`}
                          onClick={() => {
                            setCustomTargetInput(waterTarget);
                            setIsEditingTarget(!isEditingTarget);
                            setIsEditingIntake(false);
                          }}
                          title={`Set custom water target goal for ${activeDietDay}`}
                        >
                          <FiEdit2 /> Set Goal
                        </button>
                        <button
                          type="button"
                          className={`water-tool-btn ${isEditingIntake ? "active" : ""}`}
                          onClick={() => {
                            setDirectIntakeInput(waterIntake);
                            setIsEditingIntake(!isEditingIntake);
                            setIsEditingTarget(false);
                          }}
                          title={`Manually set ${activeDietDay} consumed amount`}
                        >
                          <FiSliders /> Set Intake
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="water-stats-pill">
                  <span className="water-percent">{waterPercentage}%</span>
                  <span className="water-glasses-count">
                    {Math.floor(waterIntake / 250)} / {Math.floor(waterTarget / 250)} Glasses
                  </span>
                  <span className="water-weekly-total">
                    Week: {(weeklyTotalWater / 1000).toFixed(1)}L
                  </span>
                </div>
              </div>

              {/* CUSTOM TARGET GOAL DRAWER */}
              {isEditingTarget && (
                <div className="water-custom-editor-drawer">
                  <div className="custom-drawer-header">
                    <span className="drawer-title">
                      <FiEdit2 /> Customize {activeDietDay} Water Target Goal:
                    </span>
                    <button
                      type="button"
                      className="drawer-close-btn"
                      onClick={() => setIsEditingTarget(false)}
                    >
                      ✕
                    </button>
                  </div>
                  <div className="target-presets-row">
                    <span className="presets-label">Quick Presets:</span>
                    {[2000, 2500, 3000, 3500, 4000, 4500, 5000].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        className={`target-preset-chip ${waterTarget === preset ? "active" : ""}`}
                        onClick={() => handleSaveTarget(preset)}
                      >
                        {(preset / 1000).toFixed(1)}L
                      </button>
                    ))}
                  </div>
                  <div className="custom-input-flex">
                    <span className="input-prompt">Or enter custom target for {activeDietDay}:</span>
                    <div className="input-with-button">
                      <input
                        type="number"
                        min="500"
                        max="10000"
                        step="100"
                        value={customTargetInput}
                        onChange={(e) => setCustomTargetInput(e.target.value)}
                        placeholder="e.g. 3200"
                        className="water-input-field"
                      />
                      <span className="unit-label">ml</span>
                      <button
                        type="button"
                        className="apply-custom-btn"
                        onClick={() => handleSaveTarget(Number(customTargetInput))}
                      >
                        <FiCheck /> Apply Goal
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* DIRECT INTAKE ADJUSTMENT DRAWER */}
              {isEditingIntake && (
                <div className="water-custom-editor-drawer">
                  <div className="custom-drawer-header">
                    <span className="drawer-title">
                      <FiSliders /> Manually Set {activeDietDay} Consumed Water:
                    </span>
                    <button
                      type="button"
                      className="drawer-close-btn"
                      onClick={() => setIsEditingIntake(false)}
                    >
                      ✕
                    </button>
                  </div>
                  <div className="custom-input-flex">
                    <span className="input-prompt">Enter {activeDietDay} volume:</span>
                    <div className="input-with-button">
                      <input
                        type="number"
                        min="0"
                        max="10000"
                        step="50"
                        value={directIntakeInput}
                        onChange={(e) => setDirectIntakeInput(e.target.value)}
                        placeholder="e.g. 1850"
                        className="water-input-field"
                      />
                      <span className="unit-label">ml</span>
                      <button
                        type="button"
                        className="apply-custom-btn"
                        onClick={() => handleSetExactIntake(Number(directIntakeInput))}
                      >
                        <FiCheck /> Update Intake
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* PROGRESS BAR */}
              <div className="water-progress-track">
                <div
                  className="water-progress-fill"
                  style={{ width: `${waterPercentage}%` }}
                >
                  <div className="water-progress-glow"></div>
                </div>
              </div>

              {/* INTERACTIVE GLASS INDICATORS */}
              <div className="water-glasses-row">
                {Array.from({ length: Math.min(Math.floor(waterTarget / 250), 16) }).map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`glass-indicator ${idx < Math.floor(waterIntake / 250) ? "filled" : ""}`}
                    onClick={() => handleSetGlasses(idx + 1)}
                    title={`Glass ${idx + 1} (250ml) - Click to set for ${activeDietDay}`}
                  >
                    <FiDroplet />
                    <span>{idx + 1}</span>
                  </button>
                ))}
              </div>

              {/* QUICK & CUSTOM ACTION BUTTONS */}
              <div className="water-controls-row">
                <div className="water-quick-buttons">
                  <button
                    type="button"
                    className="water-btn add-btn"
                    onClick={() => handleAddWater(250)}
                  >
                    <FiPlus /> 250 ml (Glass)
                  </button>
                  <button
                    type="button"
                    className="water-btn add-btn"
                    onClick={() => handleAddWater(500)}
                  >
                    <FiPlus /> 500 ml (Shaker)
                  </button>
                  <button
                    type="button"
                    className="water-btn add-btn"
                    onClick={() => handleAddWater(750)}
                  >
                    <FiPlus /> 750 ml (Bottle)
                  </button>

                  {/* CUSTOM AMOUNT ADDER */}
                  <div className="water-custom-log-inline">
                    <input
                      type="number"
                      min="10"
                      max="3000"
                      step="50"
                      value={customAddInput}
                      onChange={(e) => setCustomAddInput(e.target.value)}
                      placeholder="Custom ml"
                      className="water-custom-log-input"
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleAddCustomAmount();
                      }}
                    />
                    <button
                      type="button"
                      className="water-btn custom-log-btn"
                      onClick={handleAddCustomAmount}
                      disabled={!customAddInput || Number(customAddInput) <= 0}
                    >
                      <FiPlus /> Add
                    </button>
                  </div>
                </div>

                <div className="water-action-buttons">
                  {waterIntake > 0 && (
                    <button
                      type="button"
                      className="water-btn minus-btn"
                      onClick={() => handleAddWater(-250)}
                      title={`Remove 250ml from ${activeDietDay}`}
                    >
                      <FiMinus /> 250ml
                    </button>
                  )}
                  <button
                    type="button"
                    className="water-btn reset-btn"
                    onClick={handleResetWater}
                    title={`Reset ${activeDietDay} hydration`}
                  >
                    <FiRotateCcw /> Reset {activeDietDay}
                  </button>
                </div>
              </div>

              <p className="water-tip-text">
                {waterPercentage >= 100
                  ? `🏆 ${activeDietDay} hydration goal achieved! Muscle cells are fully saturated for optimal nutrient delivery & recovery.`
                  : waterPercentage >= 65
                    ? "💪 Great hydration pace! Sustained cellular volume prevents fatigue and optimizes muscle pumps."
                    : waterPercentage >= 35
                      ? "⚡ Keep hydrating! Sip water consistently between meals and peri-workout windows."
                      : `💧 Tip: Log ${activeDietDay}'s water separately — sip at least 500ml before your training session.`}
              </p>
            </div>

            <div className="diet-grid">
              {currentDietPlan.meals.map((meal) => {
                const isWorkoutMeal =
                  meal.mealType === "Pre-Workout" || meal.mealType === "Post-Workout";
                const dynamicOptions = isWorkoutMeal
                  ? getDynamicMealOptions(meal, selectedGoal, selectedDiet, activeDietDay)
                  : [];
                const mealKey = `${activeDietDay}-${meal.id}`;
                const activeOptIdx = selectedMealOptions[mealKey] || 0;
                const previewOptIdx =
                  hoveredMealOptions[mealKey] !== undefined
                    ? hoveredMealOptions[mealKey]
                    : activeOptIdx;
                const activeMealData =
                  dynamicOptions.length > 0 ? dynamicOptions[previewOptIdx] || meal : meal;
                const synergy = dailyWorkoutSynergy[activeDietDay];

                return (
                  <div
                    className={`diet-card ${isWorkoutMeal ? "dynamic-workout-card" : ""}`}
                    key={meal.id}
                  >
                    <div className="diet-image-wrap">
                      <img src={activeMealData.image} alt={activeMealData.title} />
                      <span
                        className={`diet-chip ${meal.mealType
                          .toLowerCase()
                          .replace(/[^a-z0-9]/g, "-")}`}
                      >
                        {meal.mealType}
                      </span>
                      <span className="diet-time">{meal.time}</span>
                      {isWorkoutMeal && activeMealData.badge && (
                        <span className="diet-dynamic-badge">
                          ✨ {activeMealData.badge}
                        </span>
                      )}
                      {hoveredMealOptions[mealKey] !== undefined &&
                        hoveredMealOptions[mealKey] !== activeOptIdx && (
                          <span className="diet-preview-badge">Previewing Option</span>
                        )}
                    </div>

                    <div className="diet-card-body">
                      {isWorkoutMeal && dynamicOptions.length > 0 ? (
                        <div className="dynamic-options-bar">
                          <div className="dynamic-options-header">
                            <span className="dynamic-options-label">
                              <FiZap /> DIFFERENT OPTIONS (HOVER TO PREVIEW):
                            </span>
                            <button
                              type="button"
                              className="swap-option-btn"
                              onClick={() =>
                                handleCycleOption(mealKey, dynamicOptions.length)
                              }
                              title="Cycle to next meal option"
                            >
                              <FiRefreshCw /> Swap
                            </button>
                          </div>

                          <div
                            className="option-pill-group"
                            onMouseLeave={() => handleHoverMealOption(mealKey, undefined)}
                          >
                            {dynamicOptions.map((opt, oIdx) => (
                              <button
                                key={opt.id || oIdx}
                                type="button"
                                className={`option-pill ${activeOptIdx === oIdx ? "active" : ""}`}
                                onMouseEnter={() => handleHoverMealOption(mealKey, oIdx)}
                                onClick={() => handleSelectMealOption(mealKey, oIdx)}
                              >
                                <span>{opt.icon}</span> {opt.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <div className="standard-meal-bar">
                          <div className="standard-meal-header">
                            <span className="standard-meal-label">
                              {meal.mealType === "Breakfast" ? (
                                <>
                                  <FiSun /> MORNING METABOLIC FUEL
                                </>
                              ) : meal.mealType === "Lunch" ? (
                                <>
                                  <FiActivity /> MID-DAY POWER FUEL
                                </>
                              ) : (
                                <>
                                  <FiMoon /> EVENING CELLULAR REPAIR
                                </>
                              )}
                            </span>
                            <span className="standard-macro-tag">
                              {meal.mealType === "Breakfast"
                                ? "High Bioavailability"
                                : meal.mealType === "Lunch"
                                  ? "Sustained Glycogen"
                                  : "Nocturnal Amino Recovery"}
                            </span>
                          </div>
                        </div>
                      )}

                      <div className="diet-card-header">
                        <h3>{activeMealData.title}</h3>
                        <span>{activeMealData.calories}</span>
                      </div>

                      <p className="diet-portion">{activeMealData.portion}</p>
                      <p className="diet-nutrients">{activeMealData.nutrients}</p>

                      {isWorkoutMeal && synergy ? (
                        <div className="workout-synergy-banner">
                          <span className="synergy-badge">
                            <FiZap /> {activeDietDay} WORKOUT SYNERGY
                          </span>
                          <p className="synergy-tip">
                            {meal.mealType === "Pre-Workout"
                              ? synergy.preTip
                              : synergy.postTip}
                          </p>
                        </div>
                      ) : (
                        <div
                          className={`standard-meal-footer ${meal.mealType
                            .toLowerCase()
                            .replace(/[^a-z0-9]/g, "-")}-footer`}
                        >
                          <span className="synergy-badge">
                            {meal.mealType === "Breakfast" ? (
                              <FiSun />
                            ) : meal.mealType === "Lunch" ? (
                              <FiActivity />
                            ) : (
                              <FiMoon />
                            )}{" "}
                            {meal.mealType.toUpperCase()} NUTRITION PURPOSE
                          </span>
                          <p className="synergy-tip">
                            {meal.mealType === "Breakfast"
                              ? "Restores overnight glycogen, balances morning cortisol, and primes muscle protein synthesis."
                              : meal.mealType === "Lunch"
                                ? "Stabilizes blood glucose and powers mid-day physical stamina with dense complex grains and lean proteins."
                                : "Supplies essential amino acids, zinc, and healthy fats for continuous tissue reconstruction during sleep."}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

        ) : activeMenu === "Membership & Payments" ? (

          <section className="membership-content">
            <span className="section-label">MEMBER PORTAL</span>

            <div className="membership-header-row">
              <div>
                <h1>MEMBERSHIP &amp; PAYMENTS</h1>
                <p>Manage your active subscription, access official tax invoices, and download PDF receipts.</p>
              </div>

              <button
                className="download-btn"
                onClick={() => setViewReceipt(latestReceipt)}
              >
                Download Latest Receipt(PDF)
              </button>
            </div>

            <div className="membership-card">
              <div className="membership-card-header">
                <div className="payment-badge-wrap">
                  <span className="green-dot" />
                  <span className="member-status">MEMBERSHIP ACTIVE</span>
                </div>

                <div className="summary-tag">Paid &amp; Verified</div>
              </div>

              <div className="membership-main-row">
                <div className="membership-title">
                  <h2>{userPlanName.toUpperCase()}</h2>
                  <p>Includes unlimited equipment access and personalized workout plans.</p>
                </div>

                <div className="membership-summary-box">
                  <div className="summary-row">
                    <span>Membership Fee</span>
                    <strong>₹{feeAmount.toLocaleString("en-IN")}</strong>
                  </div>
                  <div className="summary-row">
                    <span>Payment Status</span>
                    <strong>Paid &amp; Verified</strong>
                  </div>
                  <div className="summary-row">
                    <span>Expiry Date</span>
                    <strong>{expiryDateStr}</strong>
                  </div>
                </div>
              </div>

              <div className="membership-meta-grid">
                <div className="meta-item">
                  <span className="meta-label">Start Date</span>
                  <strong>{startDateStr}</strong>
                </div>
                <div className="meta-item">
                  <span className="meta-label">Renewal Due</span>
                  <strong>{expiryDateStr}</strong>
                </div>
                <div className="meta-item">
                  <span className="meta-label">Member ID</span>
                  <strong>{memberId}</strong>
                </div>
              </div>
            </div>

            <div className="payment-history-section">
              <div className="section-heading-row">
                <h3>Payment &amp; Receipt History</h3>
                <p>Official downloadable GST receipts for tax compliance and record keeping.</p>
              </div>

              <div className="receipt-table-wrap">
                <table className="receipt-table">
                  <thead>
                    <tr>
                      <th>Receipt Number</th>
                      <th>Package</th>
                      <th>Date &amp; Time</th>
                      <th>Method</th>
                      <th>Amount</th>
                      <th>Invoice</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paymentHistory.map((item) => (
                      <tr key={item.receipt}>
                        <td>{item.receipt}</td>
                        <td>{item.packageName}</td>
                        <td>{item.date}</td>
                        <td>{item.method}</td>
                        <td>₹{item.amount.toLocaleString("en-IN")}</td>
                        <td>
                          <button
                            className="view-receipt"
                            onClick={() => setViewReceipt(item)}
                          >
                            View Receipt
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="renewal-section">
              <div className="section-heading-row">
                <h3>Available Renewal &amp; Upgrade Packages</h3>
                <p>Flexible plans for continued access with better value and extended training support.</p>
              </div>

              <div className="package-grid">
                {membershipPackages.map((plan) => (
                  <div key={plan.badge} className="package-card">
                    <div className="package-badge">{plan.badge}</div>
                    <h4>{plan.name}</h4>
                    <div className="package-price">{plan.price}</div>
                    <button className="package-button">Select Plan</button>
                  </div>
                ))}
              </div>
            </div>
          </section>

        ) : activeMenu === "Dashboard" ? (

          /* DASHBOARD OVERVIEW (calorie + BMI calculator, weekly strip) */
          <section className="dashboard-overview">
            <h1>Dashboard</h1>
            <p className="overview-description">
              Enter your height and weight to see how many calories you need each day.
            </p>

            <div className="calorie-card">
              <div className="calorie-inputs">
                <label className="calorie-field">
                  <span>Height</span>
                  <div className="calorie-input-wrap">
                    <input
                      type="number"
                      inputMode="decimal"
                      min="50"
                      max="272"
                      value={dashHeight}
                      onChange={handleDashHeight}
                      aria-label="Height in centimetres"
                    />
                    <em>cm</em>
                  </div>
                </label>

                <label className="calorie-field">
                  <span>Weight</span>
                  <div className="calorie-input-wrap">
                    <input
                      type="number"
                      inputMode="decimal"
                      min="10"
                      max="500"
                      value={dashWeight}
                      onChange={handleDashWeight}
                      aria-label="Weight in kilograms"
                    />
                    <em>kg</em>
                  </div>
                </label>
              </div>

              <div className="bmi-box">
                <span>BMI</span>
                <strong>{dashBmi ?? "--"}</strong>
                <small>{dashBmiLabel}</small>
              </div>

              <div className="kcal-box">
                <span>You need per day</span>
                <strong>
                  {dashCalories !== null ? dashCalories.toLocaleString("en-IN") : "--"}
                  <small> kcal</small>
                </strong>
              </div>
            </div>

            <p className="calorie-note">
              Estimate to maintain your weight, based on an adult aged 25 with light
              activity. To lose fat eat about 400 kcal less; to gain muscle eat about
              300 kcal more.
            </p>

            <div className="weekly-schedule">
              {days.map(([day, label]) => (
                <button
                  type="button"
                  key={day}
                  className={dashDay === day ? "day-card active-day" : "day-card"}
                  onClick={() => setDashDay(day)}
                >
                  <strong>{day}</strong>
                  <span>{label}</span>
                </button>
              ))}
            </div>

            {dashFocus && (
              <div className="focus-card overview-focus">
                <div className="calendar-icon">
                  <FiCalendar />
                </div>

                <div className="focus-details">
                  <small>{dashDay.toUpperCase()} FOCUS</small>
                  <h2>{dashFocus.focus}</h2>
                </div>

                <span className="exercise-count">
                  {dashFocus.exercises.length === 0
                    ? "Rest Day"
                    : `${dashFocus.exercises.length} Exercises Assigned`}
                </span>
              </div>
            )}
          </section>

        ) : (

          <section className="other-section">
            <span className="section-label">MEMBER PORTAL</span>
            <h1>{activeMenu.toUpperCase()}</h1>
            <p>
              Welcome to your {activeMenu} section.
            </p>

            <button
              className="back-workouts"
              onClick={() => {
                setActiveMenu("My Workouts");
                navigate("/workouts");
              }}
            >
              Go to My Workouts
            </button>
          </section>

        )}

        {viewReceipt && (
          <div className="receipt-modal-backdrop" onClick={() => setViewReceipt(null)}>
            <div className="receipt-modal" onClick={(event) => event.stopPropagation()}>
              <div className="receipt-modal-header">
                <div className="receipt-company">
                  <span className="receipt-brand">FITGUIDE</span>
                  <small>Fitness Performance Gym & Fitness Center</small>
                </div>

                <div className="receipt-action-row">
                  <span className="receipt-badge">VERIFIED GYM TAX INVOICE</span>
                  <button
                    className="receipt-print-button"
                    onClick={() => window.print()}
                  >
                    Download PDF
                  </button>
                </div>
              </div>

              <div className="receipt-card-box">
                <div className="receipt-card-top">
                  <div className="receipt-user-block">
                    <span className="receipt-user-label">Member Name</span>
                    <strong>{viewReceipt.customer.name}</strong>
                  </div>

                  <div className="receipt-user-meta">
                    <span>{viewReceipt.customer.memberId}</span>
                    <span>{viewReceipt.status}</span>
                  </div>
                </div>

                <div className="receipt-profile-row">
                  <div className="receipt-profile-name">
                    <span className="receipt-avatar">{viewReceipt.customer.name.split(" ")[0][0]}</span>
                    <div>
                      <strong>{viewReceipt.customer.name}</strong>
                      <small>{viewReceipt.packageName}</small>
                    </div>
                  </div>
                  <div className="receipt-amount-tag">₹{viewReceipt.total.toLocaleString("en-IN")}</div>
                </div>

                <div className="receipt-detail-grid">
                  <div className="receipt-detail-item">
                    <span>Receipt Number</span>
                    <strong>{viewReceipt.receipt}</strong>
                  </div>
                  <div className="receipt-detail-item">
                    <span>Transaction ID</span>
                    <strong>{viewReceipt.transactionId}</strong>
                  </div>
                  <div className="receipt-detail-item">
                    <span>Invoice Date</span>
                    <strong>{viewReceipt.date}</strong>
                  </div>
                  <div className="receipt-detail-item">
                    <span>Payment Method</span>
                    <strong>{viewReceipt.method}</strong>
                  </div>
                </div>

                <div className="receipt-contact-box">
                  <div>
                    <span className="receipt-user-label">Mobile</span>
                    <strong>{viewReceipt.customer.phone}</strong>
                  </div>
                  <div>
                    <span className="receipt-user-label">Email</span>
                    <strong>{viewReceipt.customer.email}</strong>
                  </div>
                </div>

                <div className="receipt-table-box">
                  <table>
                    <thead>
                      <tr>
                        <th>Description</th>
                        <th>Duration</th>
                        <th>Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>{viewReceipt.packageName}</td>
                        <td>{viewReceipt.duration}</td>
                        <td>₹{viewReceipt.amount.toLocaleString("en-IN")}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="receipt-total-box">
                  <div className="receipt-total-row">
                    <span>Membership Fee</span>
                    <strong>₹{viewReceipt.amount.toLocaleString("en-IN")}</strong>
                  </div>
                  <div className="receipt-total-row">
                    <span>GST (CGST + SGST)</span>
                    <strong>₹{viewReceipt.gst.toLocaleString("en-IN")}</strong>
                  </div>
                  <div className="receipt-total-row grand-total">
                    <span>Total Paid</span>
                    <strong>₹{viewReceipt.total.toLocaleString("en-IN")}</strong>
                  </div>
                </div>

                <div className="receipt-footer-row">
                  <div className="receipt-status-badge">
                    <span className="status-dot" />
                    Digitally Signed &amp; Verified
                  </div>
                  <div className="receipt-validity">
                    Valid from {viewReceipt.startDate} to {viewReceipt.expiryDate}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}

export default MemberDashboard;