export const workoutPrograms = {
    muscleBuilding: {
        title: "Muscle Building Program",
        goal: "Increase muscle mass, strength, and body definition",
        daysPerWeek: 6,
        schedule: {
            Monday: "Chest & Shoulder",
            Tuesday: "Back",
            Wednesday: "Arms & Triceps",
            Thursday: "Legs",
            Friday: "Chest & Shoulder",
            Saturday: "Back / Arms",
            Sunday: "Rest"
        },
        dailyWorkouts: {
            "Chest & Shoulder": {
                Beginner: [
                    { name: "Push-Ups", sets: "3 Sets × 12 Reps" },
                    { name: "Dumbbell Chest Press", sets: "3 × 12" },
                    { name: "Machine Chest Fly", sets: "3 × 12" },
                    { name: "Dumbbell Shoulder Press", sets: "3 × 12" },
                    { name: "Lateral Raises", sets: "3 × 15" }
                ],
                Intermediate: [
                    { name: "Barbell Bench Press", sets: "4 × 10" },
                    { name: "Incline Dumbbell Press", sets: "4 × 10" },
                    { name: "Cable Chest Fly", sets: "3 × 12" },
                    { name: "Shoulder Press", sets: "4 × 10" },
                    { name: "Lateral Raises", sets: "3 × 15" },
                    { name: "Front Raises", sets: "3 × 12" }
                ],
                Advanced: [
                    { name: "Heavy Bench Press", sets: "5 × 6–8" },
                    { name: "Incline Barbell Press", sets: "4 × 8" },
                    { name: "Weighted Dips", sets: "4 × 10" },
                    { name: "Overhead Shoulder Press", sets: "5 × 6–8" },
                    { name: "Lateral Raise Drop Sets", sets: "4 Sets" },
                    { name: "Rear Delt Fly", sets: "4 × 12" }
                ]
            },
            "Back": {
                Beginner: [
                    { name: "Lat Pulldown", sets: "3 × 12" },
                    { name: "Seated Cable Row", sets: "3 × 12" },
                    { name: "Assisted Pull-Ups", sets: "3 × 8" },
                    { name: "Hyperextensions", sets: "3 × 12" }
                ],
                Intermediate: [
                    { name: "Pull-Ups", sets: "4 × 8" },
                    { name: "Barbell Row", sets: "4 × 10" },
                    { name: "Wide Grip Lat Pulldown", sets: "3 × 12" },
                    { name: "Face Pulls", sets: "3 × 15" }
                ],
                Advanced: [
                    { name: "Deadlift", sets: "5 × 5" },
                    { name: "Weighted Pull-Ups", sets: "4 × 8" },
                    { name: "T-Bar Row", sets: "4 × 10" },
                    { name: "One-Arm Dumbbell Row", sets: "4 × 12" }
                ]
            },
            "Arms & Triceps": {
                Beginner: [
                    { name: "Dumbbell Curl", sets: "3 × 12" },
                    { name: "Hammer Curl", sets: "3 × 12" },
                    { name: "Triceps Pushdown", sets: "3 × 12" },
                    { name: "Bench Dips", sets: "3 × 10" }
                ],
                Intermediate: [
                    { name: "Barbell Curl", sets: "4 × 10" },
                    { name: "Incline Dumbbell Curl", sets: "3 × 12" },
                    { name: "Skull Crushers", sets: "4 × 10" },
                    { name: "Rope Pushdown", sets: "3 × 12" }
                ],
                Advanced: [
                    { name: "Heavy Barbell Curl", sets: "5 × 8" },
                    { name: "Preacher Curl", sets: "4 × 10" },
                    { name: "Cable Curl Drop Sets", sets: "3 Sets" },
                    { name: "Close-Grip Bench Press", sets: "5 × 6–8" },
                    { name: "Overhead Dumbbell Extension", sets: "4 × 10" },
                    { name: "Weighted Dips", sets: "4 × 12" }
                ]
            },
            "Legs": {
                Beginner: [
                    { name: "Bodyweight Squats", sets: "3 × 15" },
                    { name: "Leg Press (Light)", sets: "3 × 12" },
                    { name: "Leg Curl", sets: "3 × 12" },
                    { name: "Leg Extension", sets: "3 × 12" },
                    { name: "Standing Calf Raises", sets: "3 × 15" }
                ],
                Intermediate: [
                    { name: "Barbell Squats", sets: "4 × 10" },
                    { name: "Leg Press", sets: "4 × 12" },
                    { name: "Romanian Deadlift", sets: "3 × 10" },
                    { name: "Walking Lunges", sets: "3 × 12 (Each Leg)" },
                    { name: "Seated Calf Raises", sets: "4 × 15" }
                ],
                Advanced: [
                    { name: "Heavy Back Squats", sets: "5 × 6–8" },
                    { name: "Front Squats", sets: "4 × 8" },
                    { name: "Romanian Deadlift", sets: "4 × 8" },
                    { name: "Bulgarian Split Squats", sets: "3 × 10 (Each Leg)" },
                    { name: "Heavy Standing Calf Raises", sets: "5 × 20" }
                ]
            }
        }
    },
    fatLoss: {
        title: "Fat Loss Program",
        goal: "Reduce body fat, burn calories, and improve stamina",
        duration: "45–60 minutes",
        schedule: {
            Monday: "Full Body Fat Loss + Cardio",
            Tuesday: "Lower Body + Cardio",
            Wednesday: "Upper Body + Cardio",
            Thursday: "HIIT + Core Workout",
            Friday: "Full Body Fat Loss",
            Saturday: "Cardio + Abs",
            Sunday: "Rest / Active Recovery"
        },
        dailyWorkouts: {
            "Full Body Fat Loss + Cardio": {
                Beginner: [
                    { name: "Jumping Jacks", sets: "3 × 30s" },
                    { name: "Bodyweight Squats", sets: "3 × 12" },
                    { name: "Modified Push-Ups", sets: "3 × 10" },
                    { name: "Mountain Climbers", sets: "3 × 30s" },
                    { name: "Brisk Walk/Light Jog", sets: "15 mins" }
                ],
                Intermediate: [
                    { name: "Burpees", sets: "3 × 12" },
                    { name: "Jump Squats", sets: "3 × 15" },
                    { name: "Push-Ups", sets: "3 × 15" },
                    { name: "High Knees", sets: "3 × 45s" },
                    { name: "Jogging", sets: "20 mins" }
                ],
                Advanced: [
                    { name: "Box Jumps", sets: "4 × 15" },
                    { name: "Kettlebell Swings", sets: "4 × 20" },
                    { name: "Spiderman Push-Ups", sets: "4 × 12" },
                    { name: "Battle Ropes", sets: "4 × 30s" },
                    { name: "Sprints", sets: "15 mins HIIT" }
                ]
            },
            "Lower Body + Cardio": {
                Beginner: [
                    { name: "Glute Bridges", sets: "3 × 15" },
                    { name: "Lunges", sets: "3 × 10/leg" },
                    { name: "Step-Ups", sets: "3 × 12" },
                    { name: "Cycling", sets: "15 mins" }
                ],
                Intermediate: [
                    { name: "Walking Lunges", sets: "3 × 20" },
                    { name: "Goblet Squats", sets: "3 × 15" },
                    { name: "Calf Raises", sets: "3 × 20" },
                    { name: "Cycling", sets: "20 mins" }
                ],
                Advanced: [
                    { name: "Jump Lunges", sets: "4 × 20" },
                    { name: "Bulgarian Split Squats", sets: "3 × 12/leg" },
                    { name: "Box Jumps", sets: "4 × 15" },
                    { name: "Sprints / Uphill Run", sets: "20 mins" }
                ]
            },
            "Upper Body + Cardio": {
                Beginner: [
                    { name: "Knee Push-Ups", sets: "3 × 10" },
                    { name: "Plank Shoulder Taps", sets: "3 × 20" },
                    { name: "Superman", sets: "3 × 12" },
                    { name: "Elliptical", sets: "15 mins" }
                ],
                Intermediate: [
                    { name: "Push-Ups", sets: "3 × 15" },
                    { name: "Tricep Dips", sets: "3 × 12" },
                    { name: "Pike Push-Ups", sets: "3 × 10" },
                    { name: "Rowing Machine", sets: "10 mins" }
                ],
                Advanced: [
                    { name: "Diamond Push-Ups", sets: "4 × 15" },
                    { name: "Pull-Ups (or assisted)", sets: "3 × 8" },
                    { name: "Burpees", sets: "4 × 15" },
                    { name: "Boxing / Bag Work", sets: "20 mins" }
                ]
            },
            "HIIT + Core Workout": {
                Beginner: [
                    { name: "Plank", sets: "3 × 20s" },
                    { name: "Crunches", sets: "3 × 15" },
                    { name: "Leg Raises", sets: "3 × 10" },
                    { name: "Jumping Jacks", sets: "3 × 30s" }
                ],
                Intermediate: [
                    { name: "Plank", sets: "3 × 45s" },
                    { name: "Bicycle Crunches", sets: "3 × 20" },
                    { name: "Mountain Climbers", sets: "3 × 45s" },
                    { name: "Russian Twists", sets: "3 × 20" }
                ],
                Advanced: [
                    { name: "Plank to Push-Up", sets: "4 × 15" },
                    { name: "Hanging Leg Raises", sets: "4 × 12" },
                    { name: "V-Ups", sets: "4 × 15" },
                    { name: "Tabata Sprints", sets: "4 mins" }
                ]
            },
            "Full Body Fat Loss": {
                Beginner: [
                    { name: "Bodyweight Squats", sets: "3 × 15" },
                    { name: "Push-Ups (Incline)", sets: "3 × 10" },
                    { name: "Lunges", sets: "3 × 10" },
                    { name: "Plank", sets: "30s" }
                ],
                Intermediate: [
                    { name: "Squat to Press (Dumbbells)", sets: "3 × 12" },
                    { name: "Renegade Rows", sets: "3 × 10" },
                    { name: "Kettlebell Swings", sets: "3 × 15" },
                    { name: "Plank", sets: "60s" }
                ],
                Advanced: [
                    { name: "Thrusters", sets: "4 × 12" },
                    { name: "Man-Makers", sets: "4 × 8" },
                    { name: "Box Jumps", sets: "4 × 15" },
                    { name: "Weighted Plank", sets: "60s" }
                ]
            },
            "Cardio + Abs": {
                Beginner: [
                    { name: "Brisk Walk", sets: "20 mins" },
                    { name: "Crunches", sets: "3 × 15" },
                    { name: "Heel Touches", sets: "3 × 20" }
                ],
                Intermediate: [
                    { name: "Jogging", sets: "25 mins" },
                    { name: "Leg Raises", sets: "3 × 15" },
                    { name: "Flutter Kicks", sets: "3 × 30s" }
                ],
                Advanced: [
                    { name: "Running", sets: "30 mins" },
                    { name: "Toes to Bar", sets: "3 × 12" },
                    { name: "Ab Rollout", sets: "3 × 15" }
                ]
            }
        }
    },
    combined: {
        title: "Fat Loss + Muscle Building",
        subtitle: "(Body Recomposition Program)",
        goal: "Burn fat while maintaining lean muscle mass",
        schedule: {
            Monday: "Fat Loss Workout",
            Tuesday: "Muscle Building (Chest & Shoulder)",
            Wednesday: "Fat Loss Workout",
            Thursday: "Muscle Building (Back & Arms)",
            Friday: "Fat Loss Workout",
            Saturday: "Muscle Building (Legs)",
            Sunday: "Rest"
        },
        note: "This program mixes the logic of Muscle Building and Fat Loss programs tailored for recomposition.",
        dailyWorkouts: {
            "Fat Loss Workout": {
                Beginner: [
                    { name: "Jumping Jacks", sets: "3 × 30s" },
                    { name: "Bodyweight Squats", sets: "3 × 15" },
                    { name: "Mountain Climbers", sets: "3 × 30s" },
                    { name: "High Knees", sets: "3 × 30s" },
                    { name: "Plank", sets: "Hold 30s" }
                ],
                Intermediate: [
                    { name: "Burpees", sets: "3 × 12" },
                    { name: "Jump Squats", sets: "3 × 15" },
                    { name: "Push-Ups", sets: "3 × 15" },
                    { name: "Lunge Jumps", sets: "3 × 12/leg" },
                    { name: "Russian Twists", sets: "3 × 20" }
                ],
                Advanced: [
                    { name: "Box Jumps", sets: "4 × 15" },
                    { name: "Kettlebell Swings", sets: "4 × 20" },
                    { name: "Spiderman Push-Ups", sets: "4 × 12" },
                    { name: "Sprints", sets: "10 mins HIIT" },
                    { name: "Hanging Leg Raises", sets: "4 × 15" }
                ]
            },
            "Muscle Building (Chest & Shoulder)": {
                Beginner: [
                    { name: "Push-Ups", sets: "3 × 12" },
                    { name: "Dumbbell Press", sets: "3 × 12" },
                    { name: "Lateral Raises", sets: "3 × 15" }
                ],
                Intermediate: [
                    { name: "Barbell Bench Press", sets: "4 × 10" },
                    { name: "Overhead Press", sets: "4 × 10" },
                    { name: "Incline Dumbbell Fly", sets: "3 × 12" },
                    { name: "Face Pulls", sets: "3 × 15" }
                ],
                Advanced: [
                    { name: "Heavy Bench Press", sets: "5 × 5" },
                    { name: "Military Press", sets: "4 × 8" },
                    { name: "Weighted Dips", sets: "4 × 10" },
                    { name: "Lateral Raise Drop Set", sets: "3 Sets" }
                ]
            },
            "Muscle Building (Back & Arms)": {
                Beginner: [
                    { name: "Lat Pulldown", sets: "3 × 12" },
                    { name: "Dumbbell Rows", sets: "3 × 12" },
                    { name: "Bicep Curls", sets: "3 × 15" }
                ],
                Intermediate: [
                    { name: "Pull-Ups", sets: "3 × MAX" },
                    { name: "Barbell Rows", sets: "4 × 10" },
                    { name: "Preacher Curls", sets: "3 × 12" },
                    { name: "Skull Crushers", sets: "3 × 12" }
                ],
                Advanced: [
                    { name: "Deadlift", sets: "4 × 6" },
                    { name: "Weighted Pull-Ups", sets: "4 × 8" },
                    { name: "T-Bar Rows", sets: "4 × 10" },
                    { name: "Hammer Curls", sets: "4 × 10" }
                ]
            },
            "Muscle Building (Legs)": {
                Beginner: [
                    { name: "Bodyweight Squats", sets: "3 × 15" },
                    { name: "Lunges", sets: "3 × 12" },
                    { name: "Glute Bridges", sets: "3 × 15" }
                ],
                Intermediate: [
                    { name: "Barbell Squats", sets: "4 × 10" },
                    { name: "Leg Press", sets: "4 × 12" },
                    { name: "Romanian Deadlift", sets: "3 × 10" },
                    { name: "Calf Raises", sets: "4 × 15" }
                ],
                Advanced: [
                    { name: "Heavy Squats", sets: "5 × 5" },
                    { name: "Bulgarian Split Squats", sets: "3 × 10" },
                    { name: "Stiff Leg Deadlift", sets: "4 × 8" },
                    { name: "Hack Squat", sets: "3 × 12" }
                ]
            }
        }
    }
};
