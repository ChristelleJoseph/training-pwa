export const START_DATE = new Date(2026, 4, 4) // May 4 2026

export function getWeekDates(weekNum) {
  const mon = new Date(START_DATE)
  mon.setDate(START_DATE.getDate() + (weekNum - 1) * 7)
  const sun = new Date(mon)
  sun.setDate(mon.getDate() + 6)
  const fmt = d => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  return { mon, sun, label: `${fmt(mon)} – ${fmt(sun)}, 2026` }
}

export function getDayDate(weekNum, dayIndex) {
  const mon = new Date(START_DATE)
  mon.setDate(START_DATE.getDate() + (weekNum - 1) * 7 + dayIndex)
  return mon
}

export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

export const weeks = [
  {
    n: 1, miles: '~14 MI', race: false,
    days: [
      { run: '3MI Easy (9:21-10:17/MI)\n30 Min Easy Bike. Get HR in Zone 2.', lift: 'OPTIONAL\nEasy ERGs: 10 Min Bike, 10 Min Row, 10 Min Ski.' },
      { run: 'Track Tuesday or This – 5MI Total\n1MI Easy, 6x5:00 at 7:38/MI w/ 2:00 Recovery Jogs (10:30/MI+), Cooldown to 5MI.', lift: 'Legs\n• Barbell Back Squats – Reverse Pyramid – 8, 10, 12 Reps\n• Box Step Ups – 3x10/Leg\n• Dumbbell Reverse Lunges – 3x12/Leg\n• Single Leg BW Calf Raises – 3x15 Each Leg' },
      { run: 'Off', lift: 'Upperbody\n• Dumbbell Bench Press – 4x8\n• Barbell Bent Over Row – 4x10\n• Barbell Overhead Press – 4x8\n• Lat Pulldown – 4x10\n• Push-Ups – 1 Set AMRAP' },
      { run: '3MI Easy (9:21-10:17/MI)\n30 Min Easy Bike. Zone 2.', lift: 'ERG Triangle EMOM – 32 Min (8 Rounds)\n• 12 Cal Row\n• 12 Cal Ski\n• 12 Cal BikeErg\n• 60 Sec Rest' },
      { run: '3MI Easy (9:21-10:17/MI)\nInclude 4x100M Strides. 30 Min Easy Bike. Z2.', lift: 'Off – Optional Stretch, Yoga, or Foam Roll.' },
      { run: 'Off – Optional Stretch, Yoga, or Foam Roll.', lift: '40 Min AMRAP\n• 14 Cal Row\n• 25M Sled Push\n• 10 Burpee Broad Jumps\n• 14 Cal Bike ERG\n• 50M Walking Lunges' },
      { run: 'Off – Optional Stretch, Yoga, or Foam Roll.', lift: 'Off – Optional Stretch, Yoga, or Foam Roll.' },
    ]
  },
  {
    n: 2, miles: '~18 MI', race: false,
    days: [
      { run: '3MI Easy (9:21-10:17/MI)\n35 Min Easy Bike. Get HR in Z2.', lift: 'OPTIONAL\nEasy ERGs: 10 Min Bike, 10 Min Row, 10 Min Ski.' },
      { run: '5MI Total\n1MI Easy (9:21-10:17/MI), 3xIMI at 7:48/MI w/ 90 Sec Standing Rest, Cooldown to 5MI.', lift: 'Legs\n• Barbell Front Squat – Reverse Pyramid – 8, 10, 12 Reps\n• Romanian Deadlifts – 3x12\n• Dumbbell Walking Lunges – 3x12/Leg\n• Single Leg BW Calf Raises – 3x15 Each Leg' },
      { run: 'Off – Optional Stretch, Yoga, or Foam Roll.', lift: 'Upperbody\n• Dumbbell Incline Bench Press – 4x8\n• Barbell Reverse Grip Bent Over Row – 4x10\n• Dumbbell Shoulder Press – 4x8\n• Seated Cable Row Narrow Grip – 4x10\n• Push-Ups – 1 Set AMRAP' },
      { run: '3MI Easy (9:21-10:17/MI)\n35 Min Easy Bike. Zone 2.', lift: '2 Rounds: 1:20 On / :40 Sec Rest\n• Walking Lunges\n• Burpee to Plate\n• Ski\n• Wall Balls\n• Row\n• Med Ball Sit-ups' },
      { run: '3MI Easy (9:21-10:17/MI)\n35 Min Easy Bike. Z2.', lift: 'Off – Optional Stretch, Yoga, or Foam Roll.' },
      { run: 'Compromised Running in Workout.', lift: '50 Min AMRAP\n• 800M Run\n• 20 Burpee Box Jumps\n• 18M Sled Push\n• 500M Row\n• 30 Walking Lunges' },
      { run: 'Off – Optional Stretch, Yoga, or Foam Roll.', lift: 'Off – Optional Stretch, Yoga, or Foam Roll.' },
    ]
  },
  {
    n: 3, miles: '~20 MI', race: false,
    days: [
      { run: '3MI Easy (9:21-10:17/MI)', lift: 'OPTIONAL\nEasy ERGs: 10 Min Row, 10 Min Ski, 10 Min Bike.' },
      { run: '5MI Total\n1MI Easy, 6x5MI at 7:10/MI w/ 70 Sec Standing Rest, Cooldown to 5MI.', lift: 'Legs\n• Barbell Reverse Lunges – Reverse Pyramid – 8, 10, 12 Reps\n• Dumbbell Goblet Squat – 3x12\n• Barbell Romanian Deadlift – 3x12/Leg\n• Single Leg BW Calf Raises – 3x15 Each Leg' },
      { run: 'Off – Optional Stretch, Yoga, or Foam Roll.', lift: 'Upperbody\n• Dumbbell Flat Bench Press – 4x8\n• Neutral Grip Cable Row – 4x10\n• Barbell Overhead Press – 4x8\n• BW or Assisted Pull-Ups – 4x10\n• Push-Ups – 1 Set AMRAP\nFINISHER: 3x MAX Reps Wall Balls, ARMS ONLY' },
      { run: '3MI Easy (9:21-10:17/MI)', lift: 'ERG INTERVALS\n• 1K Easy SKI → All out 2K SKI\n• 10 Min Super Easy Bike\n• 1K Easy Row → All out 2K Row\n• 10 Min Easy Bike (Keep HR Below 150)' },
      { run: '5MI Easy (9:21-10:17/MI)', lift: 'Off – Optional Stretch, Yoga, or Foam Roll.' },
      { run: 'Running in workout.', lift: '60 Min AMRAP\n• 800M Run (7:50/MI)\n• 15 Burpee Box Jumps\n• 18M Sled Push (Heavier than Open Weight)\n• 500M Row\n• 30 Walking Lunges 30-40lbs' },
      { run: 'Off – Optional Stretch, Yoga, or Foam Roll.', lift: 'Off – Optional Stretch, Yoga, or Foam Roll.' },
    ]
  },
  {
    n: 4, miles: '~23 MI', race: false,
    days: [
      { run: '4MI Easy (9:21-10:17/MI)', lift: 'OPTIONAL\nEasy ERGs: 10 Min Row, 10 Min Ski, 10 Min Bike.' },
      { run: '6MI Total\n1.5MI Easy, 8x3:00 at 7:00/MI w/ 60 Sec Slow Recovery Jog, Cooldown to 6MI.', lift: "Legs\n• Barbell Back Squat – 3x8\n• Barbell Front Squat – 3x10/Leg\n• Single Leg RDL's – 3x10/Leg\n• Standing Calf Raise – 3x15/Leg" },
      { run: 'Off – Optional Stretch, Yoga, or Foam Roll.', lift: 'Upperbody\n• Dumbbell Shoulder Press – 3x10\n• Barbell Bent Over Row – 3x10\n• Dumbbell Incline Bench – 3x8\n• Single Arm Dumbbell Row – 3x10\nFINISHER: 4 Sets AFAP – 100M Farmers Carry + Max Push-Ups' },
      { run: '4MI Easy (9:21-10:17/MI)', lift: 'ERG INTERVALS\n• 1K Easy Ski\n• 6x500M Ski at 2K Pace +5 Sec / 60 Sec Rest\n• 6x500M Row at 2K Pace +5 Sec / 60 Sec Rest\n• 1K Easy Row' },
      { run: '5MI Easy (9:21-10:17/MI)', lift: 'Off – Optional Stretch, Yoga, or Foam Roll.' },
      { run: 'Running in workout.', lift: '25 Min AMRAP: 600M Run + 12.5M Sled Pull + 12.5M Sled Push\n25 Min AMRAP: 600M Run + 30 Walking Lunges + 15 Burpee Broad Jumps\nBuy-Out: 100 Wall Balls' },
      { run: 'Off – Optional Stretch, Yoga, or Foam Roll.', lift: 'Off – Optional Stretch, Yoga, or Foam Roll.' },
    ]
  },
  {
    n: 5, miles: '~25 MI', race: false,
    days: [
      { run: '5MI Easy (9:21-10:17/MI)', lift: 'OPTIONAL\nEasy ERGs: 10 Min Row, 10 Min Ski, 10 Min Bike.' },
      { run: '7MI Total\n2.5MI Easy, 5x5:00 at 7:30/MI w/ 75 Sec Walking Recovery, Cooldown to 7MI.', lift: "Legs\n• Barbell Back Squat – 3x8\n• Barbell Front Squat – 3x10/Leg\n• Single Leg RDL's – 3x10/Leg\n• Standing Calf Raise – 3x15/Leg" },
      { run: 'Off – Optional Stretch, Yoga, or Foam Roll.', lift: 'Upperbody\n• Dumbbell Shoulder Press – 3x10\n• Barbell Bent Over Row – 3x10\n• Dumbbell Incline Bench Press – 3x8\n• Single Arm Dumbbell Row – 3x10\nFINISHER: 4 Sets AFAP – 20 Burpees to Box + Max Set Push Press w/ Bar' },
      { run: '4MI Easy (9:21-10:17/MI)', lift: '2 Rounds: 1:20 On / :40 Sec Rest\n• Walking Lunges\n• Assault Bike\n• Burpee to Plate\n• Row\n• Wall Balls\n• Assault Bike\n• Sled Push' },
      { run: '5MI Easy (9:21-10:17/MI)', lift: 'Off – Optional Stretch, Yoga, or Foam Roll.' },
      { run: 'Running in workout.', lift: '20 Min Run (7:50/MI) + 5 Min Easy Assault Bike (HR <155)\n• 800M Run + 1K Ski (60s Rest)\n• 800M Run + 50M Sled Push (60s Rest)\n• 800M Run + 50 Burpees to Plate (60s Rest)\n• 800M Run + 60 Lunges (60s Rest)\n• 800M Run + 60 Wall Balls' },
      { run: 'Off – Optional Stretch, Yoga, or Foam Roll.', lift: 'Off – Optional Stretch, Yoga, or Foam Roll.' },
    ]
  },
  {
    n: 6, miles: '~25 MI', race: false,
    days: [
      { run: '5MI Easy (9:21-10:17/MI)', lift: 'OPTIONAL\nEasy ERGs: 10 Min Row, 10 Min Ski, 10 Min Bike.' },
      { run: '7MI Total\n2.5MI Easy, 5x5:00 at 7:30/MI w/ 75 Sec Walking Recovery, Cooldown to 7MI.', lift: 'Legs\n• Barbell Back Squat – 3x6 w/ 1 Set AMRAP Finish\n• Single Leg Leg Extension – 3x12/Leg\n• Single Leg Hamstring Curl – 3x12/Leg\n• Standing Calf Raise – 3x15/Leg' },
      { run: 'Off – Optional Stretch, Yoga, or Foam Roll.', lift: 'Upperbody\n• Barbell Military Press – 3x8 w/ AMRAP Finish\n• Reverse Grip Barbell Bent Over Row – 3x8 w/ AMRAP Finish\n• Barbell Bench Press – 3x8\n• Plate Loaded Single Arm Row – 3x12\nFINISHER: 4 Sets AFAP – 8 Burpee Broad Jumps + 250M Row' },
      { run: '5MI Easy (9:21-10:17/MI)', lift: '2 Rounds: 1:20 On / :40 Sec Rest\n• Walking Lunges\n• Ski\n• Burpee to Plate\n• Row\n• Walking Lunges\n• Ski\n• Burpee to Plate' },
      { run: '5MI Easy (9:21-10:17/MI)', lift: 'Off – Optional Stretch, Yoga, or Foam Roll.' },
      { run: 'Running in workout.', lift: '20 Min Run (7:50/MI) + 5 Min Easy Assault Bike\n• 800M Run + 1K Row (60s Rest)\n• 800M Run + 50M Sled Pull (60s Rest)\n• 800M Run + 50M Burpee Broad Jumps (60s Rest)\n• 800M Run + 1K Ski (60s Rest)\n• 800M Run + 100 Wall Balls' },
      { run: 'Off – Optional Stretch, Yoga, or Foam Roll.', lift: 'Off – Optional Stretch, Yoga, or Foam Roll.' },
    ]
  },
  {
    n: 7, miles: '~25 MI', race: false,
    days: [
      { run: '5MI Easy (9:21-10:17/MI)', lift: 'OPTIONAL\nEasy ERGs: 10 Min Row, 10 Min Ski, 10 Min Bike.' },
      { run: '7MI Total\n3MI Easy, 3-5-7-5-3 Min intervals at 7:00/MI w/ 75 Sec Standing Rest. Cooldown to 7MI.', lift: 'Legs\n• Barbell Back Squat – 3x6 w/ 1 Set AMRAP Finish\n• Single Leg Leg Extension – 3x12/Leg\n• Single Leg Hamstring Curl – 3x12/Leg\n• Standing Calf Raise – 3x15/Leg' },
      { run: 'Off – Optional Stretch, Yoga, or Foam Roll.', lift: 'Upperbody\n• Barbell Military Press – 3x8 w/ AMRAP Finish\n• Reverse Grip Barbell Bent Over Row – 3x8 w/ AMRAP Finish\n• Barbell Bench Press – 3x8\n• Plate Loaded Single Arm Row – 3x12' },
      { run: '4MI Easy (9:21-10:17/MI)', lift: '40 Min AMRAP\n• 15 Cal Row\n• 18M Sled Pull\n• 20 Wall Balls\n• 12 Cal BikeErg\n• 30 Reverse Lunges' },
      { run: '5MI Easy (9:21-10:17/MI)', lift: 'Off – Optional Stretch, Yoga, or Foam Roll.' },
      { run: 'Running in Workout.', lift: 'Three 17.5 Min AMRAPs – 52.5 MIN Total\n• Min 0-17.5: 500M Run (7:50/MI) + 30 Reverse Lunges (20lb DBs)\n• Min 17.5-35: 10 Burpee Broad Jumps + 500M Run (7:50/MI)\n• Min 35-52.5: 20 Wall Balls + 500M Run (7:50/MI)' },
      { run: 'Off – Optional Stretch, Yoga, or Foam Roll.', lift: 'Off – Optional Stretch, Yoga, or Foam Roll.' },
    ]
  },
  {
    n: 8, miles: '~20 MI', race: false,
    days: [
      { run: '4MI Easy (9:21-10:17/MI)', lift: 'OPTIONAL\nEasy ERGs: 10 Min Row, 10 Min Ski, 10 Min Bike.' },
      { run: '6MI Total\n2.5MI Easy, 3x1200M at 6:55/MI w/ 400M Recovery (No Slower than 10:00/MI), Cooldown to 6MI.', lift: 'Legs\n• Barbell Reverse Lunges – Reverse Pyramid – 8, 10, 12 Reps\n• Dumbbell Goblet Squat – 3x12\n• Barbell Romanian Deadlift – 3x12/Leg\n• Single Leg BW Calf Raises – 3x15 Each Leg' },
      { run: 'Off – Optional Stretch, Yoga, or Foam Roll.', lift: 'Upperbody\n• Dumbbell Shoulder Press – 3x8\n• Barbell Bent Over Row – 3x8\n• Dumbbell Incline Bench – 3x8\n• Single Arm Dumbbell Row – 3x10' },
      { run: '4MI Easy (9:21-10:17/MI)', lift: '40 Min AMRAP\n• 15 Cal BikeErg\n• 20 Walking Lunges\n• 8 Burpee Broad Jumps\n• 15 Cal Row\n• 100M Farmers Carry\n• 8 Burpee Box Jumps' },
      { run: '3MI Easy (9:21-10:17/MI)', lift: 'Off – Optional Stretch, Yoga, or Foam Roll.' },
      { run: 'Running in Workout.', lift: '25 Min AMRAP: 600M Run (7:50/MI) + 12.5M Sled Pull + 12.5M Sled Push\n25 Min AMRAP: 600M Run + 30 Walking Lunges + 15 Burpee Broad Jumps\nBuy-Out: 100 Wall Balls' },
      { run: 'Off – Optional Stretch, Yoga, or Foam Roll.', lift: 'Off – Optional Stretch, Yoga, or Foam Roll.' },
    ]
  },
  {
    n: 9, miles: '~17-20 MI', race: true,
    days: [
      { run: '4MI Easy (9:21-10:17/MI)', lift: 'OPTIONAL\nEasy ERGs: 10 Min Row, 10 Min Ski, 10 Min Bike.' },
      { run: 'GET ON A TRACK – 5MI Total\n2MI Easy, 5x5.5MI at 7:20/MI w/ 60 Sec Standing Rest, Cooldown to 5MI.', lift: "Legs (DON'T GO HEAVY)\n• Leg Press Machine – 3x10\n• Box Step Ups – 3x10/Leg\n• Leg Extension Machine – 3x10\n• Hip Abduction Machine – 3x15\n• Standing Calf Raise – 3x15" },
      { run: 'Off – Optional Stretch, Yoga, or Foam Roll.', lift: "Upperbody (Don't go heavy)\n• Chest Press Machine – 3x10\n• Shoulder Press Machine – 3x10\n• Lat Pulldown Machine – 3x10\n• Chest Fly Machine – 2x8\n• Dumbbell Lateral Raise – 2x8\n• Cable Bicep Curl – 2x12\n• V Bar Tricep Pushdown – 2x12" },
      { run: 'Off – Optional Stretch, Yoga, or Foam Roll.', lift: '• 5 Min Row to Warmup\n• 2x1K Row at Goal Race Pace w/ 60 Sec Rest\n• 2x1K Ski at Goal Race Pace w/ 60 Sec Rest' },
      { run: '3MI Easy (9:21-10:17/MI)', lift: 'Off – Optional Stretch, Yoga, or Foam Roll.' },
      { run: 'Off – Optional 2MI Shakeout (9:00-10:00/MI)', lift: 'Off – Optional Stretch, Yoga, or Foam Roll.' },
      { run: 'RACEDAY', lift: '' },
    ]
  },
  {
    n: 10, miles: '~21 MI', race: false,
    days: [
      { run: '3MI Easy (9:30-10:30/MI)', lift: 'OPTIONAL\nEasy ERGs: 10 Min Row, 10 Min Ski, 10 Min Bike.' },
      { run: '5MI Total\n1MI Easy, 5x5:00 at 7:20/MI w/ 60 Sec Standing Rest, Cooldown to 5MI.', lift: 'Legs\n• Barbell Back Squat – 3x8 w/ AMRAP Finish\n• Single Leg Leg Extension – 3x12/Leg\n• Single Leg Hamstring Curl – 3x12/Leg\n• Hip Abduction Machine – 3x15\n• Standing Calf Raise – 3x15/Leg' },
      { run: 'Off – Optional Stretch, Yoga, or Foam Roll.', lift: "Upperbody\n• Chest Press Machine – 3x8 w/ AMRAP Finish\n• Wide Grip Lat Pull Down – 3x8 w/ AMRAP Finish\n• Barbell Military Press – 3x8 w/ AMRAP Finish\n• Neutral Grip Seated Cable Row – 2 Set AMRAP\n• BW Push-Ups – 2 Set AMRAP\n• TRX T's and Y's – 2 Set AMRAP" },
      { run: '3MI Easy (9:30-10:30/MI)', lift: "Upperbody\n• Chest Press Machine – 3x8 w/ AMRAP Finish\n• Wide Grip Lat Pull Down – 3x8 w/ AMRAP Finish\n• Barbell Military Press – 3x8 w/ AMRAP Finish\n• Neutral Grip Seated Cable Row – 2 Set AMRAP\n• BW Push-Ups – 2 Set AMRAP\n• TRX T's and Y's – 2 Set AMRAP" },
      { run: '3MI Easy (9:30-10:30/MI)', lift: 'Off – Optional Stretch, Yoga, or Foam Roll.' },
      { run: '7MI Total\n2.5MI Easy (9:30-10:30/MI), 2x12:30 at 7:40/MI w/ 2:30 Recovery Jog, Cooldown to 7MI.', lift: 'Off – Optional Stretch, Yoga, or Foam Roll.' },
      { run: 'Off – Optional Stretch, Yoga, or Foam Roll.', lift: 'Off – Optional Stretch, Yoga, or Foam Roll.' },
    ]
  },
  {
    n: 11, miles: 'Race Week 2', race: true,
    days: [
      { run: 'Off – Optional Stretch, Yoga, or Foam Roll.', lift: 'OPTIONAL\nEasy ERGs: 10 Min Row, 10 Min Ski, 10 Min Bike.' },
      { run: 'GET ON A TRACK – 5MI Total\n2MI Easy, 5x5.5MI at 7:25/MI w/ 60 Sec Standing Rest, Cooldown to 5MI.', lift: "Legs (DON'T GO HEAVY)\n• Leg Press Machine – 3x10\n• Box Step Ups – 3x10/Leg\n• Leg Extension Machine – 3x10\n• Hip Abduction Machine – 3x15\n• Standing Calf Raise – 3x15" },
      { run: 'Off – Optional Stretch, Yoga, or Foam Roll.', lift: "Upperbody (Don't go heavy)\n• Chest Press Machine – 3x10\n• Shoulder Press Machine – 3x10\n• Lat Pulldown Machine – 3x10\n• Chest Fly Machine – 2x8\n• Dumbbell Lateral Raise – 2x8" },
      { run: 'Off – Optional Stretch, Yoga, or Foam Roll.', lift: '30 Min Easy Assault Bike' },
      { run: '3MI Easy (9:30-10:30/MI)', lift: 'Off – Optional Stretch, Yoga, or Foam Roll.' },
      { run: 'Off – Optional Stretch, Yoga, or Foam Roll.', lift: 'Off – Optional Stretch, Yoga, or Foam Roll.' },
      { run: 'RACEDAY', lift: '' },
    ]
  },
  {
    n: 12, miles: '~21 MI', race: false,
    days: [
      { run: 'Off – Optional Stretch, Yoga, or Foam Roll.', lift: 'Off – Optional Stretch, Yoga, or Foam Roll.' },
      { run: 'Off – Optional Stretch, Yoga, or Foam Roll.', lift: 'Upperbody\n• Dumbbell Incline Bench Press – 3x8 w/ AMRAP Finish\n• Flat Bar Reverse Grip Cable Row – 3x8 w/ AMRAP Finish\n• Dumbbell Arnold Press – 3x8\n• Barbell Pull-Ups – 2 Set AMRAP\n• BW Push-Ups – 2 Set AMRAP' },
      { run: '3MI Easy (9:30-10:30/MI)', lift: 'Legs (TAKE REST DAY IF STILL SORE)\n• Leg Press Machine – 3x10\n• Box Step Ups – 3x10/Leg\n• Leg Extension Machine – 3x10\n• Hip Abduction Machine – 3x15\n• Standing Calf Raise – 3x15' },
      { run: 'Off – Optional Stretch, Yoga, or Foam Roll.', lift: 'Easy ERGs: 10 Min Row, 10 Min Ski, 10 Min Bike.' },
      { run: '3MI Easy (9:30-10:30/MI)', lift: 'Off – Optional Stretch, Yoga, or Foam Roll.' },
      { run: '6MI Total\n3MI Easy (9:30-10:30/MI), 2MI at 7:47/MI, 1MI Easy (9:30-10:30/MI)', lift: 'Off – Optional Stretch, Yoga, or Foam Roll.' },
      { run: 'Off – Optional Stretch, Yoga, or Foam Roll.', lift: 'Off – Optional Stretch, Yoga, or Foam Roll.' },
    ]
  },
  {
    n: 13, miles: '~21 MI', race: false,
    days: [
      { run: '3MI Easy (9:30-10:30/MI)', lift: 'OPTIONAL\nEasy ERGs: 10 Min Row, 10 Min Ski, 10 Min Bike.' },
      { run: '5MI Total\n1.25MI Easy, 4x6.2MI at 7:15/MI w/ 60 Sec Walking Recovery, Cooldown to 5MI.', lift: 'Legs\n• Barbell Reverse Lunges – 3x8 w/ AMRAP Finish\n• Barbell RDL – 3x12\n• Dumbbell Goblet Squat – 3x10\n• Hip Abduction Machine – 3x15\n• Hip Adduction Machine – 3x10' },
      { run: '3MI Easy (9:30-10:30/MI)', lift: 'Upperbody\n• Barbell Bent Over Row – 3x8 w/ AMRAP Finish\n• Incline Dumbbell Bench Press – 3x8 w/ AMRAP Finish\n• Dumbbell Shoulder Press – 3x8 w/ AMRAP Finish\n• Reverse Grip Lat Pulldown – 2 Set AMRAP\n• Dumbbell Flat Bench Press – 2 Set AMRAP\n• Single Arm Cable Front Raise – 2 Set AMRAP' },
      { run: 'Off – Optional Stretch, Yoga, or Foam Roll.', lift: 'Off – Optional Stretch, Yoga, or Foam Roll.' },
      { run: '3MI Easy (9:30-10:30/MI)', lift: 'Off – Optional Stretch, Yoga, or Foam Roll.' },
      { run: '7MI Total\n2MI Easy (9:30-10:30/MI), 2x10:00 at 7:30/MI w/ 2:00 Recovery Jog, Cooldown to 7MI.', lift: 'Off – Optional Stretch, Yoga, or Foam Roll.' },
      { run: 'Off – Optional Stretch, Yoga, or Foam Roll.', lift: 'Off – Optional Stretch, Yoga, or Foam Roll.' },
    ]
  },
]
