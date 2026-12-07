import React, { useState, useEffect, useRef } from "react";
import {
  FiUsers, FiSave, FiTrash2, FiPlus, FiPlay, FiEdit2, FiCheck, FiX,
  FiSun, FiActivity, FiImage, FiVideo, FiUploadCloud,
} from "react-icons/fi";
import "../../styles/AdminWorkouts.css";

/* ================= EXTRA STYLES (upload + video player) ================= */
const EXTRA_CSS = `
/* ===== Append this to AdminWorkouts.css ===== */

/* Cover area: image OR video frame OR placeholder */
.admin-exercise-img-wrap {
  position: relative;
  overflow: hidden;
}
.admin-exercise-img-wrap img,
.admin-exercise-img-wrap video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  pointer-events: none;
}

.admin-exercise-placeholder {
  width: 100%;
  height: 100%;
  min-height: 165px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: #6b7280;
  background: #0d110e;
  font-size: 13px;
}
.admin-exercise-placeholder svg {
  font-size: 28px;
}

/* Play overlay is now a <button>: reset native look */
button.admin-demo-play-overlay {
  border: none;
  background: transparent;
  cursor: pointer;
  padding: 0;
}

/* Day cards are now <button>s: keep the old look */
button.admin-day-card {
  font: inherit;
  color: inherit;
  text-align: left;
  cursor: pointer;
}

/* File pickers inside the modal */
.admin-file-drop {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px;
  border: 1px dashed rgba(197, 255, 22, 0.35);
  border-radius: 8px;
  background: #090c0a;
  color: #9ca3af;
  font-size: 13px;
  cursor: pointer;
  transition: border-color 0.15s, color 0.15s;
}
.admin-file-drop:hover,
.admin-file-drop:focus-within {
  border-color: #c5ff16;
  color: #ffffff;
}
.admin-file-drop svg {
  flex-shrink: 0;
  font-size: 18px;
  color: #c5ff16;
}

/* Video modal */
.admin-video-modal {
  max-width: 720px;
  width: 92%;
}
.admin-video-modal video {
  width: 100%;
  max-height: 60vh;
  border-radius: 8px;
  background: #000;
}
.admin-media-hint {
  color: #9ca3af;
  font-size: 13px;
  margin: 0;
}

.admin-modal-primary-btn:disabled,
.admin-modal-secondary-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

`;

/* ================= MEDIA STORAGE (IndexedDB) ================= */
// Stores uploaded exercise images/videos as Blobs in IndexedDB.
// (localStorage can't hold videos: ~5MB limit. IndexedDB can hold hundreds of MB.)

const DB_NAME = "fitguideMedia";
const STORE = "files";
let dbPromise = null;

const openDB = () => {
  if (!dbPromise) {
    dbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => req.result.createObjectStore(STORE);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }
  return dbPromise;
};

const run = async (mode, action) => {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, mode);
    const req = action(tx.objectStore(STORE));
    tx.oncomplete = () => resolve(req ? req.result : undefined);
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  });
};

const keyOf = (exerciseId, kind) => `${exerciseId}:${kind}`; // kind: "image" | "video"

const saveMedia = (exerciseId, kind, blob) =>
  run("readwrite", (s) => s.put(blob, keyOf(exerciseId, kind)));

const getMedia = (exerciseId, kind) =>
  run("readonly", (s) => s.get(keyOf(exerciseId, kind)));

const deleteMedia = (exerciseId, kind) =>
  run("readwrite", (s) => s.delete(keyOf(exerciseId, kind)));

const deleteAllMedia = async (exerciseId) => {
  await deleteMedia(exerciseId, "image");
  await deleteMedia(exerciseId, "video");
};


/* ================= SEED DATA ================= */

// ===== YOUR OWN FILES (already prepared) =====
// Put them in the  public/  folder and list the paths here.
//   public/workouts/images/1.jpg ... 6.jpg   -> served as /workouts/images/1.jpg
//   public/workouts/videos/1.mp4 ... 3.mp4   -> served as /workouts/videos/1.mp4
// Card 1 uses image 1 + video 1, card 2 -> image 2 + video 2 ... (videos repeat if
// you have fewer than 6). Leave DEMO_IMAGES empty ([]) to use video frames as covers.
const DEMO_IMAGES = [
  
"public/images/mon/bench-Press.jpeg",
"public/images/mon/incline-press.jpeg",
"public/images/mon/standing Cable Fly.jpeg",
"public/images/mon/seated Dumbbell shoulder press.jpeg",
"public/images/mon/Triceps Rope Pushdown.jpeg",
"public/images/mon/parallel Bar Dips.jpeg",


"public/images/tue/lat pulldown.jpeg",
"public/images/tue/Seated Cable Row.jpeg",
"public/images/tue/Barbell Row.jpeg",
"public/images/tue/Dumbbell Curl Biceps.jpeg",
"public/images/tue/Hammer Curl Biceps.jpeg",
"public/images/tue/Face Pull Rear Delts.jpeg",


"public/images/wed/Barbell Squat Legs.jpeg",
"public/images/wed/Leg Press Legs.jpeg",
"public/images/wed/Romanian Deadlift Hamstrings.jpeg",,
"public/images/wed/Leg Extension Quads.jpeg",
"public/images/wed/Calf Raise Calves.jpeg",
"public/images/wed/plank.jpeg",

"public/images/thu/Overhead Press.jpeg",
"public/images/thu/Lateral Raise.jpeg",,
"public/images/thu/Front Raise.jpeg",
"public/images/thu/Skull Crusher.jpeg",
"public/images/thu/Barbell Curl.jpeg",
"public/images/thu/Shrugs Traps.jpeg",

"public/images/fri/Deadlift.jpeg",
"public/images/fri/Push Ups.jpeg",
"public/images/fri/Pull Ups.jpeg",
"public/images/fri/Walking Lunges.jpeg",
"public/images/fri/Kettlebell Swing.jpeg",
"public/images/fri/Burpees.jpeg",

"public/images/sat/Treadmill Run.jpeg",
"public/images/sat/Rowing Machine.jpeg",
"public/images/sat/Jump Rope.jpeg",
"public/images/sat/Mountain Climbers.jpeg",
"public/images/sat/Hip Mobility Flow.jpeg",
"public/images/sat/Full Body Stretch.jpeg",
];

const DEMO_VIDEOS = [
   // MON
  "public/videos/mon/bench-press.mp4",
  "public/videos/mon/incline-press.mp4",
  "public/videos/mon/cable-fly.mp4",
  "public/videos/mon/shoulder-press.mp4",
  "public/videos/mon/triceps-pushdown.mp4",
  "public/videos/mon/dips.mp4",

  // TUE
  "public/videos/tue/lat-pulldown.mp4",
  "public/videos/tue/cable-row.mp4",
  "public/videos/tue/barbell-row.mp4",
  "public/videos/tue/dumbbell-curl.mp4",
  "public/videos/tue/hammer-curl.mp4",
  "public/videos/tue/face-pull.mp4",

  // WED
  "public/videos/wed/squat.mp4",
  "public/videos/wed/leg-press.mp4",
  "public/videos/wed/rdl.mp4",
  "public/videos/wed/leg-extension.mp4",
  "public/videos/wed/calf-raise.mp4",
  "public/videos/wed/plank.mp4",

  // THU
  "public/videos/thu/overhead-press.mp4",
  "public/videos/thu/lateral-raise.mp4",
  "public/videos/thu/front-raise.mp4",
  "public/videos/thu/skull-crusher.mp4",
  "public/videos/thu/barbell-curl.mp4",
  "public/videos/thu/shrugs.mp4",

  // FRI
  "public/videos/fri/deadlift.mp4",
  "public/videos/fri/push-ups.mp4",
  "public/videos/fri/pull-ups.mp4",
  "public/videos/fri/lunges.mp4",
  "public/videos/fri/kb-swing.mp4",
  "public/videos/fri/burpees.mp4",

  // SAT
  "public/videos/sat/treadmill.mp4",
  "public/videos/sat/rowing.mp4",
  "public/videos/sat/jump-rope.mp4",
  "public/videos/sat/mountain-climbers.mp4",
  "public/videos/sat/hip-mobility.mp4",
  "public/videos/sat/stretch.mp4",
];

// slot = position of the card in the day (0-5)
const getDemoImage = (ex) =>
  DEMO_IMAGES.length ? DEMO_IMAGES[(ex.slot ?? 0) % DEMO_IMAGES.length] : null;
const getDemoVideo = (ex) =>
  DEMO_VIDEOS.length ? DEMO_VIDEOS[(ex.slot ?? 0) % DEMO_VIDEOS.length] : null;

const ex = (id, name, sets, reps, i) => ({
  id,
  name,
  sets,
  reps,
  hasImage: false, // true when you upload your own image from the admin modal
  hasVideo: false, // true when you upload your own video from the admin modal
  mediaVersion: 0,
  slot: i,
});

const day = (prefix, name, list) => ({
  name,
  exercises: list.map(([n, s, r], i) => ex(`${prefix}-${i + 1}`, n, s, r, i)),
});
const rest = (name) => ({ name, isRest: true, exercises: [] });

const daysOfWeek = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const categories = [
  "Fat Loss",
  "Strength Training",
  "Muscle Building",
  "Weight Loss",
];

const initialSchedules = {
  "Fat Loss": {
    Monday: day("fl-m", "Metabolic Full-Body Ignition", [
      ["Kettlebell Power Swings", "3", "12 - 15 Reps"],
      ["Flat Barbell Bench Press", "3", "10 - 12 Reps"],
      ["Standing Cable Fly", "3", "12 - 15 Reps"],
      ["Goblet Squats", "3", "15 Reps"],
      ["Dumbbell Renegade Rows", "3", "10 Reps"],
      ["Plank Hold", "3", "45 Secs"],
    ]),
    Tuesday: day("fl-t", "HIIT Core & Cardio Blast", [
      ["Incline Dumbbell Press", "3", "10 - 12 Reps"],
      ["Medicine Ball Slams", "4", "15 Reps"],
      ["Battle Ropes Circuit", "4", "45 Secs"],
      ["Mountain Climbers", "3", "30 Secs"],
      ["Bicycle Crunches", "3", "20 Reps"],
      ["Jump Rope Intervals", "4", "60 Secs"],
    ]),
    Wednesday: day("fl-w", "Lower Body Conditioning", [
      ["Barbell Back Squats", "3", "10 - 12 Reps"],
      ["Walking Dumbbell Lunges", "3", "12 Reps / Leg"],
      ["Leg Press Machine", "3", "12 - 15 Reps"],
      ["Glute Bridges", "3", "15 Reps"],
      ["Bulgarian Split Squats", "3", "10 Reps / Leg"],
      ["Standing Calf Raises", "3", "15 - 20 Reps"],
    ]),
    Thursday: day("fl-th", "Upper Body Hypertrophy", [
      ["Lat Pulldown (Wide Grip)", "3", "10 - 12 Reps"],
      ["Seated Cable Rows", "3", "12 Reps"],
      ["Seated Dumbbell Shoulder Press", "3", "10 - 12 Reps"],
      ["Dumbbell Lateral Raises", "3", "12 - 15 Reps"],
      ["Triceps Rope Pushdown", "3", "12 - 15 Reps"],
      ["Dumbbell Hammer Curls", "3", "12 Reps"],
    ]),
    Friday: day("fl-f", "Cardio Shred & Abs", [
      ["Hanging Knee Raises", "3", "15 Reps"],
      ["Treadmill Sprints Circuit", "5", "1 Min High"],
      ["Russian Twists", "3", "20 Reps"],
      ["Burpees", "4", "12 Reps"],
      ["Rowing Machine Intervals", "4", "250 Meters"],
      ["Lying Leg Raises", "3", "15 Reps"],
    ]),
    Saturday: day("fl-s", "Full-Body Strength Endurance", [
      ["Romanian Deadlifts", "3", "10 Reps"],
      ["Push-ups to Plank Hold", "3", "15 Reps"],
      ["Kettlebell Swings", "4", "15 Reps"],
      ["Dumbbell Thrusters", "3", "12 Reps"],
      ["Box Step-Ups", "3", "12 Reps / Leg"],
      ["Farmer's Walk", "3", "40 Meters"],
    ]),
    Sunday: rest("Recovery & Rest"),
  },

  "Strength Training": {
    Monday: day("st-m", "Heavy Chest & Triceps Surge", [
      ["Barbell Bench Press", "4", "6 - 8 Reps"],
      ["Incline Dumbbell Press", "3", "8 - 10 Reps"],
      ["Weighted Parallel Bar Dips", "3", "8 - 10 Reps"],
      ["Close-Grip Bench Press", "3", "8 Reps"],
      ["Cable Chest Fly", "3", "12 Reps"],
      ["Overhead Triceps Extension", "3", "10 - 12 Reps"],
    ]),
    Tuesday: day("st-t", "Back & Pull Power", [
      ["Barbell Deadlift", "4", "5 Reps"],
      ["Weighted Pull-Ups", "4", "6 - 8 Reps"],
      ["Bent-Over Barbell Rows", "4", "8 Reps"],
      ["T-Bar Row", "3", "8 - 10 Reps"],
      ["Face Pulls", "3", "15 Reps"],
      ["Barbell Shrugs", "3", "10 Reps"],
    ]),
    Wednesday: day("st-w", "Leg Power Foundations", [
      ["Barbell Back Squat", "4", "5 - 6 Reps"],
      ["Front Squat", "3", "6 - 8 Reps"],
      ["Heavy Leg Press", "4", "8 - 10 Reps"],
      ["Romanian Deadlift", "3", "8 Reps"],
      ["Walking Lunges", "3", "10 Reps / Leg"],
      ["Standing Calf Raises", "4", "12 - 15 Reps"],
    ]),
    Thursday: day("st-th", "Overhead & Shoulder Strength", [
      ["Standing Overhead Barbell Press", "4", "6 - 8 Reps"],
      ["Heavy Dumbbell Shrugs", "3", "10 Reps"],
      ["Push Press", "3", "5 Reps"],
      ["Arnold Press", "3", "8 - 10 Reps"],
      ["Rear Delt Fly", "3", "12 - 15 Reps"],
      ["Upright Row", "3", "10 Reps"],
    ]),
    Friday: day("st-f", "Shoulders & Arms Power", [
      ["Close-Grip Bench Press", "4", "6 - 8 Reps"],
      ["Barbell Bicep Curls", "3", "8 - 10 Reps"],
      ["Skull Crushers", "3", "8 - 10 Reps"],
      ["Hammer Curls", "3", "10 Reps"],
      ["Dumbbell Lateral Raises", "3", "12 Reps"],
      ["Cable Triceps Pushdown", "3", "10 - 12 Reps"],
    ]),
    Saturday: day("st-s", "Power Clean & Core", [
      ["Romanian Deadlifts", "4", "6 - 8 Reps"],
      ["Farmer's Walk Heavy Carry", "3", "40 Meters"],
      ["Power Cleans", "4", "4 - 5 Reps"],
      ["Hanging Leg Raises", "3", "12 Reps"],
      ["Ab Wheel Rollouts", "3", "10 Reps"],
      ["Weighted Plank", "3", "45 Secs"],
    ]),
    Sunday: rest("Rest & Muscle Repair"),
  },

  "Muscle Building": {
    Monday: day("mb-m", "Chest Hypertrophy Focus", [
      ["Flat Dumbbell Press", "4", "10 - 12 Reps"],
      ["Incline Barbell Press", "3", "10 - 12 Reps"],
      ["Pec Deck Cable Fly", "3", "12 - 15 Reps"],
      ["Push-Ups", "3", "15 Reps"],
      ["Decline Press", "3", "10 - 12 Reps"],
      ["Dumbbell Pullover", "3", "12 Reps"],
    ]),
    Tuesday: day("mb-t", "Lats & Upper Back", [
      ["Wide-Grip Lat Pulldown", "4", "10 - 12 Reps"],
      ["One-Arm Dumbbell Row", "3", "10 - 12 Reps"],
      ["Seated Cable Rows", "3", "12 Reps"],
      ["Straight-Arm Pulldown", "3", "12 - 15 Reps"],
      ["Chest-Supported Row", "3", "10 - 12 Reps"],
      ["Back Extensions", "3", "15 Reps"],
    ]),
    Wednesday: day("mb-w", "Quadriceps & Calves", [
      ["Barbell Squats", "4", "10 - 12 Reps"],
      ["Leg Extension Machine", "3", "12 - 15 Reps"],
      ["Standing Calf Raises", "4", "15 - 20 Reps"],
      ["Hack Squat", "3", "10 - 12 Reps"],
      ["Leg Press", "3", "12 - 15 Reps"],
      ["Seated Calf Raises", "3", "15 - 20 Reps"],
    ]),
    Thursday: day("mb-th", "Deltoids & Traps", [
      ["Seated Dumbbell Shoulder Press", "4", "10 - 12 Reps"],
      ["Dumbbell Lateral Raises", "3", "12 - 15 Reps"],
      ["Dumbbell Front Raises", "3", "12 Reps"],
      ["Rear Delt Fly", "3", "12 - 15 Reps"],
      ["Barbell Shrugs", "3", "12 Reps"],
      ["Cable Face Pulls", "3", "15 Reps"],
    ]),
    Friday: day("mb-f", "Biceps & Triceps Pump", [
      ["Incline Dumbbell Curls", "3", "12 Reps"],
      ["Triceps Rope Pushdown", "3", "12 - 15 Reps"],
      ["Barbell Curls", "3", "10 - 12 Reps"],
      ["Overhead Dumbbell Extension", "3", "12 Reps"],
      ["Preacher Curls", "3", "10 - 12 Reps"],
      ["Bench Dips", "3", "12 - 15 Reps"],
    ]),
    Saturday: day("mb-s", "Hamstrings & Glutes", [
      ["Romanian Deadlifts", "4", "10 - 12 Reps"],
      ["Seated Leg Curl", "3", "12 - 15 Reps"],
      ["Hip Thrusts", "4", "10 - 12 Reps"],
      ["Walking Lunges", "3", "12 Reps / Leg"],
      ["Lying Leg Curl", "3", "12 Reps"],
      ["Cable Glute Kickbacks", "3", "12 Reps / Leg"],
    ]),
    Sunday: rest("Rest & Nutritive Recovery"),
  },

  "Weight Loss": {
    Monday: day("wl-m", "Calorie Torch Circuit", [
      ["Burpees to Box Jumps", "4", "12 Reps"],
      ["Kettlebell Goblet Squats", "3", "15 Reps"],
      ["Mountain Climbers", "3", "30 Secs"],
      ["High Knees", "4", "30 Secs"],
      ["Jumping Jacks", "4", "45 Secs"],
      ["Skater Jumps", "3", "20 Reps"],
    ]),
    Tuesday: day("wl-t", "Speed Intervals", [
      ["Rowing Machine Sprints", "5", "250 Meters"],
      ["Jump Rope Conditioning", "4", "60 Secs"],
      ["Battle Ropes Slams", "4", "45 Secs"],
      ["Assault Bike Sprints", "5", "30 Secs"],
      ["Shuttle Runs", "4", "20 Meters"],
      ["Tuck Jumps", "3", "12 Reps"],
    ]),
    Wednesday: day("wl-w", "Full Body Resistance", [
      ["Dumbbell Thrusters", "3", "12 - 15 Reps"],
      ["Walking Lunges", "3", "12 Reps / Leg"],
      ["Push-Up to Renegade Row", "3", "10 Reps"],
      ["Kettlebell Deadlifts", "3", "15 Reps"],
      ["Dumbbell Step-Ups", "3", "12 Reps / Leg"],
      ["Inverted Rows", "3", "10 - 12 Reps"],
    ]),
    Thursday: day("wl-th", "Core & Mobility", [
      ["Russian Twists with Medicine Ball", "3", "20 Reps"],
      ["Plank Shoulder Taps", "3", "45 Secs"],
      ["Dead Bug", "3", "12 Reps / Side"],
      ["Bicycle Crunches", "3", "20 Reps"],
      ["Side Plank", "3", "30 Secs / Side"],
      ["Cat-Cow Mobility", "2", "10 Reps"],
    ]),
    Friday: day("wl-f", "Metabolic Conditioning", [
      ["Incline Treadmill Power Walk", "1", "20 Mins"],
      ["Kettlebell Swings", "4", "15 Reps"],
      ["Stair Climber", "1", "15 Mins"],
      ["Cycling Intervals", "5", "1 Min High"],
      ["Medicine Ball Slams", "4", "15 Reps"],
      ["Jump Squats", "3", "15 Reps"],
    ]),
    Saturday: day("wl-s", "Functional Stamina", [
      ["Sled Push / Cycling Intervals", "4", "45 Secs"],
      ["Bodyweight Squat Jumps", "3", "15 Reps"],
      ["Bear Crawls", "3", "20 Meters"],
      ["Lateral Lunges", "3", "12 Reps / Leg"],
      ["Plank Jacks", "3", "30 Secs"],
      ["Farmer's Walk", "3", "40 Meters"],
    ]),
    Sunday: rest("Rest & Hydration"),
  },
};

/* ================= COMPONENT ================= */

const STORAGE_KEY = "fitguideAdminSchedules_v5"; // new key: old v2 data had duplicate stock images
const MAX_IMAGE_MB = 10;
const MAX_VIDEO_MB = 150;

const emptyExercise = () => ({
  id: `ex-${Date.now()}`,
  name: "",
  sets: "3",
  reps: "10 - 12 Reps",
  hasImage: false,
  hasVideo: false,
  mediaVersion: 0,
});

const formatSize = (bytes) =>
  bytes > 1024 * 1024
    ? `${(bytes / 1024 / 1024).toFixed(1)} MB`
    : `${Math.round(bytes / 1024)} KB`;

/* Loads a blob from IndexedDB and gives back a temporary object URL */
function useMediaUrl(exerciseId, kind, enabled, version) {
  const [url, setUrl] = useState(null);

  useEffect(() => {
    if (!enabled) {
      setUrl(null);
      return undefined;
    }
    let cancelled = false;
    let objectUrl = null;

    getMedia(exerciseId, kind)
      .then((blob) => {
        if (blob && !cancelled) {
          objectUrl = URL.createObjectURL(blob);
          setUrl(objectUrl);
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [exerciseId, kind, enabled, version]);

  return url;
}

/* One exercise card: cover = uploaded image, else video first frame, else placeholder */
function ExerciseCard({ ex, onPlay, onEdit, onDelete }) {
  const imageUrl = useMediaUrl(ex.id, "image", ex.hasImage, ex.mediaVersion);
  const uploadedVideoUrl = useMediaUrl(ex.id, "video", ex.hasVideo, ex.mediaVersion);
  const staticImage = getDemoImage(ex);
  const videoUrl = uploadedVideoUrl || getDemoVideo(ex);

  return (
    <div className="admin-exercise-card">
      <div className="admin-exercise-img-wrap">
        {imageUrl || staticImage ? (
          <img src={imageUrl || staticImage} alt={ex.name} />
        ) : videoUrl ? (
          <video
            src={`${videoUrl}#t=${(ex.slot ?? 0) >= DEMO_VIDEOS.length ? 3 : 0.5}`}
            preload="metadata"
            muted
            playsInline
          />
        ) : (
          <div className="admin-exercise-placeholder">
            <FiImage />
            <span>No image yet</span>
          </div>
        )}

        {videoUrl && (
          <button
            type="button"
            className="admin-demo-play-overlay"
            onClick={onPlay}
            aria-label={`Play demo video for ${ex.name}`}
          >
            <FiPlay />
          </button>
        )}
      </div>

      <div className="admin-exercise-card-content">
        <h4>{ex.name}</h4>

        <div className="admin-exercise-metrics-row">
          <div className="admin-metric-box">
            <span className="metric-lbl">Sets</span>
            <span className="metric-val">{ex.sets}</span>
          </div>
          <div className="admin-metric-box">
            <span className="metric-lbl">Reps</span>
            <span className="metric-val">{ex.reps}</span>
          </div>
        </div>

        <div className="admin-exercise-card-actions">
          <button
            type="button"
            className="admin-card-action-btn edit"
            onClick={onEdit}
          >
            <FiEdit2 /> Edit
          </button>
          <button
            type="button"
            className="admin-card-action-btn delete"
            onClick={onDelete}
          >
            <FiTrash2 /> Remove
          </button>
        </div>
      </div>
    </div>
  );
}

/* Fullscreen video player modal */
function VideoPlayerModal({ exercise, onClose }) {
  const uploaded = useMediaUrl(
    exercise.id,
    "video",
    exercise.hasVideo,
    exercise.mediaVersion
  );
  const url = uploaded || getDemoVideo(exercise);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="admin-modal-backdrop" onClick={onClose}>
      <div
        className="admin-modal-window admin-video-modal"
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="admin-modal-top">
          <div className="admin-modal-title-wrap">
            <h2>{exercise.name}</h2>
          </div>
          <button
            type="button"
            className="admin-modal-close-btn"
            onClick={onClose}
            aria-label="Close video"
          >
            <FiX />
          </button>
        </div>
        <div className="admin-modal-body">
          {url ? (
            <video src={url} controls autoPlay playsInline />
          ) : (
            <p className="admin-media-hint">Loading video…</p>
          )}
        </div>
      </div>
    </div>
  );
}

function AdminWorkouts() {
  const [schedules, setSchedules] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // fall back to seed data
      }
    }
    return initialSchedules;
  });

  const [selectedGoal, setSelectedGoal] = useState("Fat Loss");
  const [selectedDay, setSelectedDay] = useState("Monday");
  const [toastMessage, setToastMessage] = useState("");
  const [saving, setSaving] = useState(false);

  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  // { mode: "add" | "edit", data: {...}, imageFile: File|null, videoFile: File|null }
  const [exerciseModal, setExerciseModal] = useState(null);
  const [playingExercise, setPlayingExercise] = useState(null);

  const toastTimer = useRef(null);

  const currentDayData = schedules[selectedGoal]?.[selectedDay] || {
    name: `${selectedDay} Workout`,
    exercises: [],
  };
  const isRestDay = currentDayData.isRest || selectedDay === "Sunday";

  const [workoutNameInput, setWorkoutNameInput] = useState(
    currentDayData.name || ""
  );

  useEffect(() => {
    setWorkoutNameInput(schedules[selectedGoal]?.[selectedDay]?.name || "");
  }, [selectedGoal, selectedDay, schedules]);

  const showToast = (msg) => {
    clearTimeout(toastTimer.current);
    setToastMessage(msg);
    toastTimer.current = setTimeout(() => setToastMessage(""), 3500);
  };

  const persistSchedules = (next) => {
    setSchedules(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  // One helper for every change to the selected day
  const updateDay = (patch) => {
    persistSchedules({
      ...schedules,
      [selectedGoal]: {
        ...schedules[selectedGoal],
        [selectedDay]: { ...currentDayData, ...patch },
      },
    });
  };

  const handleSaveWorkoutName = () => {
    const name = workoutNameInput.trim();
    if (!name) {
      showToast("Workout name can't be empty.");
      return;
    }
    updateDay({ name });
    showToast(`Saved workout name: "${name}"`);
  };

  const handleClearDay = async () => {
    if (
      !window.confirm(
        `Clear all exercises for ${selectedGoal} - ${selectedDay}?`
      )
    )
      return;
    try {
      await Promise.all(
        (currentDayData.exercises || []).map((e) => deleteAllMedia(e.id))
      );
    } catch {
      /* ignore media cleanup errors */
    }
    updateDay({ exercises: [] });
    showToast(`Cleared exercises for ${selectedDay}.`);
  };

  const handleDeleteExercise = async (ex) => {
    if (!window.confirm(`Remove "${ex.name}" from ${selectedDay}?`)) return;
    try {
      await deleteAllMedia(ex.id);
    } catch {
      /* ignore */
    }
    updateDay({
      exercises: (currentDayData.exercises || []).filter((e) => e.id !== ex.id),
    });
    showToast("Exercise removed from schedule.");
  };

  /* ---------- file picking (validates type + size) ---------- */
  const handlePickFile = (kind, file) => {
    if (!file) return;
    const isImage = kind === "image";
    const maxMb = isImage ? MAX_IMAGE_MB : MAX_VIDEO_MB;

    if (!file.type.startsWith(isImage ? "image/" : "video/")) {
      showToast(`Please choose a valid ${kind} file.`);
      return;
    }
    if (file.size > maxMb * 1024 * 1024) {
      showToast(`${isImage ? "Image" : "Video"} must be under ${maxMb} MB.`);
      return;
    }
    setExerciseModal((m) => ({
      ...m,
      [isImage ? "imageFile" : "videoFile"]: file,
    }));
  };

  /* ---------- save add / edit ---------- */
  const handleSaveExerciseModal = async (e) => {
    e.preventDefault();
    const { mode, data, imageFile, videoFile } = exerciseModal;
    setSaving(true);

    try {
      if (imageFile) await saveMedia(data.id, "image", imageFile);
      if (videoFile) await saveMedia(data.id, "video", videoFile);
    } catch {
      setSaving(false);
      showToast("Could not store the file. Browser storage may be full.");
      return;
    }

    const count = (currentDayData.exercises || []).length;
    const exercise = {
      ...data,
      ...(mode === "add"
        ? { slot: count % 6 }
        : {}),
      name: data.name.trim(),
      hasImage: data.hasImage || !!imageFile,
      hasVideo: data.hasVideo || !!videoFile,
      mediaVersion: Date.now(), // forces cards to reload the new file
    };

    const list = currentDayData.exercises || [];
    const exercises =
      mode === "add"
        ? [...list, exercise]
        : list.map((x) => (x.id === exercise.id ? exercise : x));

    updateDay({ exercises });
    showToast(
      mode === "add"
        ? `Added ${exercise.name} to ${selectedDay}!`
        : `Updated ${exercise.name}!`
    );
    setSaving(false);
    setExerciseModal(null);
  };

  const handleAssignToMembers = () => {
    setIsAssignModalOpen(false);
    showToast(
      `Weekly schedule for "${selectedGoal}" assigned to all matching members!`
    );
  };

  const openAddModal = () =>
    setExerciseModal({
      mode: "add",
      data: emptyExercise(),
      imageFile: null,
      videoFile: null,
    });

  const setField = (field, value) =>
    setExerciseModal((m) => ({ ...m, data: { ...m.data, [field]: value } }));

  return (
    <div className="admin-workout-management-page">
      <style>{EXTRA_CSS}</style>
      {toastMessage && (
        <div className="admin-toast-banner">
          <FiCheck /> {toastMessage}
        </div>
      )}

      {/* Header */}
      <div className="admin-workout-header-row">
        <div className="admin-heading-block">
          <h1>Workout Management</h1>
          <p>
            Manage Monday–Saturday training workouts and Sunday Rest Day for
            each member fitness goal.
          </p>
        </div>

        <button
          type="button"
          className="admin-assign-schedule-btn"
          onClick={() => setIsAssignModalOpen(true)}
        >
          <FiUsers />
          <span>Assign Weekly Schedule to Members</span>
        </button>
      </div>

      {/* Card 1: Goal filter & weekly schedule */}
      <div className="admin-workout-filter-card">
        <div className="admin-filter-group-block">
          <label className="admin-section-micro-label">
            Fitness Goal Category
          </label>
          <div className="admin-goal-pills-row">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`admin-goal-pill ${
                  selectedGoal === cat ? "active" : ""
                }`}
                onClick={() => setSelectedGoal(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="admin-filter-group-block" style={{ marginTop: "18px" }}>
          <label className="admin-section-micro-label">Weekly Schedule</label>
          <div className="admin-schedule-days-grid">
            {daysOfWeek.map((day) => {
              const dayObj = schedules[selectedGoal]?.[day] || {};
              const isRest = dayObj.isRest || day === "Sunday";
              const exCount = dayObj.exercises?.length || 0;
              const isActive = selectedDay === day;

              return (
                <button
                  type="button"
                  key={day}
                  className={`admin-day-card ${isActive ? "active" : ""} ${
                    isRest ? "sunday-card" : ""
                  }`}
                  onClick={() => setSelectedDay(day)}
                >
                  <div className="admin-day-card-name">{day}</div>
                  <div className="admin-day-card-count">
                    {isRest
                      ? "Rest Day"
                      : `${exCount} exercise${exCount === 1 ? "" : "s"}`}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Card 2: Action bar (hidden on rest day) */}
      {!isRestDay && (
        <div className="admin-workout-action-bar">
          <div className="admin-workout-name-section">
            <label className="admin-micro-label">
              {selectedGoal} · {selectedDay} Workout Name
            </label>
            <div className="admin-workout-name-input-group">
              <input
                type="text"
                value={workoutNameInput}
                onChange={(e) => setWorkoutNameInput(e.target.value)}
                placeholder="e.g. Metabolic Full-Body Ignition"
              />
              <button
                type="button"
                className="admin-save-name-btn"
                onClick={handleSaveWorkoutName}
              >
                <FiSave />
                <span>Save Name</span>
              </button>
            </div>
          </div>

          <div className="admin-workout-action-buttons">
            <button
              type="button"
              className="admin-clear-day-btn"
              onClick={handleClearDay}
            >
              <FiTrash2 />
              <span>Clear Day Workout</span>
            </button>
            <button
              type="button"
              className="admin-add-exercise-btn"
              onClick={openAddModal}
            >
              <FiPlus />
              <span>Add Exercise</span>
            </button>
          </div>
        </div>
      )}

      {/* Card 3: Exercises grid */}
      {isRestDay ? (
        <div className="admin-sunday-rest-box">
          <div className="admin-sunday-icon-wrap">
            <FiSun />
          </div>
          <h3>Recovery &amp; Rest Day</h3>
          <p>
            Sunday is configured as an athlete recovery period. Muscle repair,
            sleep, and optimal nutrition occur on this day with zero gym
            training assigned.
          </p>
        </div>
      ) : (
        <div className="admin-exercises-grid">
          {currentDayData.exercises && currentDayData.exercises.length > 0 ? (
            currentDayData.exercises.map((ex) => (
              <ExerciseCard
                key={ex.id}
                ex={ex}
                onPlay={() => setPlayingExercise(ex)}
                onEdit={() =>
                  setExerciseModal({
                    mode: "edit",
                    data: { ...ex },
                    imageFile: null,
                    videoFile: null,
                  })
                }
                onDelete={() => handleDeleteExercise(ex)}
              />
            ))
          ) : (
            <div className="admin-no-exercises-card">
              <FiActivity />
              <p>No exercises added for {selectedDay} yet.</p>
              <button
                type="button"
                className="admin-add-exercise-btn"
                onClick={openAddModal}
              >
                <FiPlus /> Add First Exercise
              </button>
            </div>
          )}
        </div>
      )}

      {/* VIDEO PLAYER */}
      {playingExercise && (
        <VideoPlayerModal
          exercise={playingExercise}
          onClose={() => setPlayingExercise(null)}
        />
      )}

      {/* ASSIGN SCHEDULE MODAL */}
      {isAssignModalOpen && (
        <div
          className="admin-modal-backdrop"
          onClick={() => setIsAssignModalOpen(false)}
        >
          <div
            className="admin-modal-window"
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="admin-modal-top">
              <div className="admin-modal-title-wrap">
                <h2>Assign Schedule to Members</h2>
              </div>
              <button
                type="button"
                className="admin-modal-close-btn"
                onClick={() => setIsAssignModalOpen(false)}
              >
                <FiX />
              </button>
            </div>

            <div className="admin-modal-body">
              <p style={{ color: "#9ca3af", fontSize: "13px", marginTop: 0 }}>
                This will synchronize the current{" "}
                <strong style={{ color: "#c5ff16" }}>{selectedGoal}</strong>{" "}
                weekly training schedule to all active members enrolled with
                this fitness goal.
              </p>

              <div
                style={{
                  background: "#090c0a",
                  padding: "16px",
                  borderRadius: "8px",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <div style={{ fontSize: "12px", color: "#9ca3af" }}>
                  Selected Goal:
                </div>
                <div
                  style={{
                    fontSize: "15px",
                    fontWeight: 700,
                    color: "#ffffff",
                    marginTop: "2px",
                  }}
                >
                  {selectedGoal}
                </div>
                <div
                  style={{
                    fontSize: "12px",
                    color: "#9ca3af",
                    marginTop: "12px",
                  }}
                >
                  Days Configured:
                </div>
                <div
                  style={{ fontSize: "13px", color: "#ffffff", marginTop: "2px" }}
                >
                  Monday through Saturday + Sunday Rest Day
                </div>
              </div>
            </div>

            <div className="admin-modal-foot">
              <button
                type="button"
                className="admin-modal-secondary-btn"
                onClick={() => setIsAssignModalOpen(false)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="admin-modal-primary-btn"
                onClick={handleAssignToMembers}
              >
                <FiCheck /> Confirm &amp; Assign
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ADD / EDIT EXERCISE MODAL */}
      {exerciseModal && (
        <div
          className="admin-modal-backdrop"
          onClick={() => !saving && setExerciseModal(null)}
        >
          <div
            className="admin-modal-window"
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="admin-modal-top">
              <div className="admin-modal-title-wrap">
                <h2>
                  {exerciseModal.mode === "add"
                    ? `Add Exercise to ${selectedDay}`
                    : "Edit Exercise"}
                </h2>
              </div>
              <button
                type="button"
                className="admin-modal-close-btn"
                onClick={() => setExerciseModal(null)}
                disabled={saving}
              >
                <FiX />
              </button>
            </div>

            <form onSubmit={handleSaveExerciseModal}>
              <div className="admin-modal-body">
                <div
                  className="admin-modal-edit-fields"
                  style={{ gridTemplateColumns: "1fr" }}
                >
                  <div className="admin-edit-field">
                    <label htmlFor="ex-name">Exercise Name</label>
                    <input
                      id="ex-name"
                      type="text"
                      placeholder="e.g. Flat Barbell Bench Press"
                      value={exerciseModal.data.name}
                      onChange={(e) => setField("name", e.target.value)}
                      required
                    />
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: "12px",
                    }}
                  >
                    <div className="admin-edit-field">
                      <label htmlFor="ex-sets">Sets</label>
                      <input
                        id="ex-sets"
                        type="number"
                        min="1"
                        placeholder="3"
                        value={exerciseModal.data.sets}
                        onChange={(e) => setField("sets", e.target.value)}
                        required
                      />
                    </div>
                    <div className="admin-edit-field">
                      <label htmlFor="ex-reps">Reps / Duration</label>
                      <input
                        id="ex-reps"
                        type="text"
                        placeholder="10 - 12 Reps"
                        value={exerciseModal.data.reps}
                        onChange={(e) => setField("reps", e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  {/* IMAGE UPLOAD */}
                  <div className="admin-edit-field">
                    <label>Cover Image</label>
                    <label className="admin-file-drop" htmlFor="ex-image">
                      <FiUploadCloud />
                      <span>
                        {exerciseModal.imageFile
                          ? `${exerciseModal.imageFile.name} (${formatSize(
                              exerciseModal.imageFile.size
                            )})`
                          : exerciseModal.data.hasImage
                          ? "Image uploaded. Choose a file to replace it"
                          : `Choose an image (JPG, PNG, WebP, max ${MAX_IMAGE_MB} MB)`}
                      </span>
                    </label>
                    <input
                      id="ex-image"
                      type="file"
                      accept="image/*"
                      hidden
                      onChange={(e) => {
                        handlePickFile("image", e.target.files[0]);
                        e.target.value = "";
                      }}
                    />
                  </div>

                  {/* VIDEO UPLOAD */}
                  <div className="admin-edit-field">
                    <label>Demo Video</label>
                    <label className="admin-file-drop" htmlFor="ex-video">
                      <FiVideo />
                      <span>
                        {exerciseModal.videoFile
                          ? `${exerciseModal.videoFile.name} (${formatSize(
                              exerciseModal.videoFile.size
                            )})`
                          : exerciseModal.data.hasVideo
                          ? "Video uploaded. Choose a file to replace it"
                          : `Choose a video (MP4, WebM, max ${MAX_VIDEO_MB} MB)`}
                      </span>
                    </label>
                    <input
                      id="ex-video"
                      type="file"
                      accept="video/mp4,video/webm,video/quicktime"
                      hidden
                      onChange={(e) => {
                        handlePickFile("video", e.target.files[0]);
                        e.target.value = "";
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className="admin-modal-foot">
                <button
                  type="button"
                  className="admin-modal-secondary-btn"
                  onClick={() => setExerciseModal(null)}
                  disabled={saving}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="admin-modal-primary-btn"
                  disabled={saving}
                >
                  <FiCheck />
                  {saving
                    ? "Saving…"
                    : exerciseModal.mode === "add"
                    ? "Add to Day"
                    : "Save Exercise"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminWorkouts;