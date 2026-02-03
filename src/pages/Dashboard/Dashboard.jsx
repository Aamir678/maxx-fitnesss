import { useState, useEffect } from 'react';
import { workoutPrograms } from '../../data/workouts';
import { dietPlans } from '../../data/diets';
import { Calendar, User, Activity, Dumbbell } from 'lucide-react';

const Dashboard = () => {
    const [goal, setGoal] = useState(() => localStorage.getItem('userGoal') || 'muscle');
    const [level, setLevel] = useState(() => localStorage.getItem('userLevel') || 'Intermediate');
    const [program, setProgram] = useState(null);
    const [dietType, setDietType] = useState('nonVeg'); // "veg" or "nonVeg"
    const [today, setToday] = useState('');
    const [selectedDay, setSelectedDay] = useState('');

    // User Stats State
    const [weight, setWeight] = useState(() => localStorage.getItem('userWeight') || '');
    const [height, setHeight] = useState(() => localStorage.getItem('userHeight') || '');

    // Persist stats
    useEffect(() => {
        if (weight) localStorage.setItem('userWeight', weight);
        if (height) localStorage.setItem('userHeight', height);
    }, [weight, height]);

    // Calculate BMI
    const calculateBMI = () => {
        if (!weight || !height) return null;
        const h = height / 100; // cm to m
        const bmi = (weight / (h * h)).toFixed(1);
        return bmi;
    };

    const bmi = calculateBMI();
    const getBMIStatus = (bmi) => {
        if (!bmi) return '';
        if (bmi < 18.5) return 'Underweight';
        if (bmi < 25) return 'Healthy';
        if (bmi < 30) return 'Overweight';
        return 'Obese';
    };
    const getWeightAdvice = () => {
        if (!weight || !height || !bmi) return null;
        const h = height / 100;
        const bmiVal = parseFloat(bmi);

        if (bmiVal >= 25) {
            const targetWeight = (24.9 * h * h);
            const loss = (weight - targetWeight).toFixed(1);
            return `Lose ~${loss} kg to reach Healthy weight`;
        } else if (bmiVal < 18.5) {
            const targetWeight = (18.5 * h * h);
            const gain = (targetWeight - weight).toFixed(1);
            return `Gain ~${gain} kg to reach Healthy weight`;
        }
        return "You are at a healthy weight!";
    };

    const calculateCalories = () => {
        if (!weight || !height) return null;
        // Simplified Mifflin-St Jeor (assuming Male, age 25 for generic estimate)
        // BMR = 10W + 6.25H - 5A + 5
        let bmr = (10 * weight) + (6.25 * height) - (5 * 25) + 5;

        // Activity Multiplier (assuming Moderate exercise for fitness app users)
        let tdee = bmr * 1.55;

        // Adjust for Goal
        if (goal === 'fatloss') return Math.round(tdee - 500);
        if (goal === 'muscle') return Math.round(tdee + 300);
        return Math.round(tdee); // Maintenance/Combined
    };

    // Persist goal changes
    useEffect(() => {
        localStorage.setItem('userGoal', goal);
    }, [goal]);

    useEffect(() => {
        localStorage.setItem('userLevel', level);
    }, [level]);

    useEffect(() => {
        // Map simplified keys to program keys
        if (goal === 'muscle') setProgram(workoutPrograms.muscleBuilding);
        else if (goal === 'fatloss') setProgram(workoutPrograms.fatLoss);
        else if (goal === 'combined') setProgram(workoutPrograms.combined);
        else setProgram(workoutPrograms.muscleBuilding);

        // Set Today's Date
        const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        const currentDay = days[new Date().getDay()];
        setToday(currentDay);
        // Initialize selectedDay to today
        if (!selectedDay) setSelectedDay(currentDay);
    }, [goal]);

    if (!program) return <div className="loading">Loading...</div>;

    // Logic for displaying workout based on SELECTION, not just today
    const displayDay = selectedDay || today;
    const displayFocus = program.schedule[displayDay] || 'Rest';
    const isRestDay = displayFocus.includes('Rest');

    // Attempt to match the specific workout routine from dailyWorkouts
    const todaysWorkout = program.dailyWorkouts ? program.dailyWorkouts[displayFocus] : null;

    // Get Diet Plan based on Goal
    const currentDietPlan = dietPlans[goal === 'fatloss' ? 'fatLoss' : 'muscleBuilding'] ?
        dietPlans[goal === 'fatloss' ? 'fatLoss' : 'muscleBuilding'][dietType] : [];

    return (
        <div className="dashboard-page">
            <div className="container">

                {/* Dashboard Header */}
                <div className="dashboard-header">
                    <div className="welcome-text">
                        <h1>Welcome Back!</h1>
                        <div className="goal-selector">
                            <label>Current Goal:</label>
                            <select
                                value={goal}
                                onChange={(e) => setGoal(e.target.value)}
                                className="goal-dropdown"
                            >
                                <option value="muscle">Muscle Building</option>
                                <option value="fatloss">Fat Loss</option>
                                <option value="combined">Fat Loss + Muscle</option>
                            </select>
                        </div>
                        <div className="goal-selector">
                            <label>Level:</label>
                            <select
                                value={level}
                                onChange={(e) => setLevel(e.target.value)}
                                className="goal-dropdown"
                            >
                                <option value="Beginner">Beginner</option>
                                <option value="Intermediate">Intermediate</option>
                                <option value="Advanced">Advanced</option>
                            </select>
                        </div>
                    </div>
                    <div className="dashboard-stats">
                        {/* BMI / Stats Card */}
                        <div className="stat-card bmi-card">
                            <div className="inputs-row">
                                <div className="input-group">
                                    <label>Weight (kg)</label>
                                    <input
                                        type="number"
                                        value={weight}
                                        onChange={(e) => setWeight(e.target.value)}
                                        placeholder="0"
                                    />
                                </div>
                                <div className="input-group">
                                    <label>Height (cm)</label>
                                    <input
                                        type="number"
                                        value={height}
                                        onChange={(e) => setHeight(e.target.value)}
                                        placeholder="0"
                                    />
                                </div>
                            </div>
                            {bmi && (
                                <div className="bmi-result">
                                    <span className="bmi-value">BMI: {bmi}</span>
                                    <span className={`bmi-status ${getBMIStatus(bmi).toLowerCase()}`}>{getBMIStatus(bmi)}</span>
                                    {getWeightAdvice() && (
                                        <p className="weight-advice" style={{ marginTop: '10px', fontSize: '0.9rem', color: '#F4D03F' }}>
                                            {getWeightAdvice()}
                                        </p>
                                    )}
                                </div>
                            )}
                        </div>

                        <div className="stat-card">
                            <Activity className="icon-gold" />
                            <span>{today}</span>
                            <small>Today's Focus: {program.schedule[today]}</small>
                        </div>
                    </div>
                </div>

                {/* Weekly Schedule */}
                <section className="section schedule-section">
                    <h2>Weekly Schedule</h2>
                    <div className="schedule-grid">
                        {Object.entries(program.schedule).map(([day, focus]) => (
                            <div
                                key={day}
                                className={`day-card ${day === today ? 'is-today' : ''} ${day === selectedDay ? 'is-selected' : ''}`}
                                onClick={() => setSelectedDay(day)}
                                style={{ cursor: 'pointer' }}
                            >
                                <div className="day-header">
                                    <Calendar size={16} />
                                    <span>{day}</span>
                                </div>
                                <div className="day-focus">
                                    {focus}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Today's Workout View */}
                <section className="section workout-view">
                    <h2>
                        {displayDay === today ? "Today's Workout" : `${displayDay}'s Workout`}: <span className="highlight">{displayFocus}</span>
                    </h2>
                    <div className="workout-container">
                        {isRestDay ? (
                            <div className="combined-note">
                                <Activity size={48} className="icon-gold" />
                                <p>Relax and recover today! Light stretching or walking is recommended.</p>
                            </div>
                        ) : todaysWorkout && todaysWorkout[level] ? (
                            <div className="workout-group">
                                <table className="workout-table">
                                    <thead>
                                        <tr>
                                            <th>Exercise</th>
                                            <th>Sets / Reps / Duration</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {todaysWorkout[level].map((exercise, idx) => (
                                            <tr key={idx}>
                                                <td>{exercise.name}</td>
                                                <td>{exercise.sets}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <div className="combined-note">
                                <Dumbbell size={48} className="icon-gold" />
                                <p>Please refer to the detailed guide for <strong>{displayFocus}</strong>.</p>
                            </div>
                        )}
                    </div>
                </section>

                {/* Diet Plan Section */}
                <section className="section diet-section">
                    <div className="section-header-row">
                        <h2>Diet Plan</h2>
                        <div className="toggle-container">
                            <span className={dietType === 'veg' ? 'active' : ''}>Veg</span>
                            <label className="switch">
                                <input
                                    type="checkbox"
                                    checked={dietType === 'nonVeg'}
                                    onChange={() => setDietType(dietType === 'veg' ? 'nonVeg' : 'veg')}
                                />
                                <span className="slider round"></span>
                            </label>
                            <span className={dietType === 'nonVeg' ? 'active' : ''}>Non-Veg</span>
                        </div>
                    </div>

                    {/* Dynamic Calorie Card */}
                    {calculateCalories() && (
                        <div className="calorie-card">
                            <div className="cal-info">
                                <h3>Daily Calorie Target</h3>
                                <div className="cal-value">{calculateCalories()} kcal</div>
                            </div>
                            <div className="cal-note">
                                <p><strong>Note for {weight}kg:</strong> The meal plan below lists the recommended foods. Please adjust portion sizes to meet your <strong>{calculateCalories()} kcal</strong> target.</p>
                            </div>
                        </div>
                    )}

                    <div className="diet-grid">
                        {currentDietPlan && currentDietPlan.map((item, idx) => (
                            <div key={idx} className="meal-card">
                                <span className="meal-title">{item.meal}</span>
                                <p className="meal-item">{item.items}</p>
                            </div>
                        ))}
                    </div>
                </section>

            </div>

            <style>{`
        .dashboard-page {
          padding-top: 2rem;
        }

        .dashboard-header {
           display: flex;
           justify-content: space-between;
           align-items: center;
           margin-bottom: 3rem;
           flex-wrap: wrap;
           gap: 1rem;
        }

        .welcome-text h1 {
           font-size: 2.5rem;
           margin-bottom: 0.5rem;
        }

        .welcome-text p {
           color: var(--text-dim);
           font-size: 1.1rem;
        }

        .stat-card {
           background: var(--card-bg);
           padding: 1rem 1.5rem;
           border-radius: 8px;
           display: flex;
           flex-direction: column;
           align-items: center;
           border: 1px solid #333;
           min-width: 180px;
        }

        .dashboard-stats {
            display: flex;
            gap: 1rem;
            flex-wrap: wrap;
        }

        .inputs-row {
            display: flex;
            gap: 1rem;
            margin-bottom: 0.5rem;
        }

        .input-group {
            display: flex;
            flex-direction: column;
            gap: 4px;
        }

        .input-group label {
            font-size: 0.75rem;
            color: var(--text-dim);
        }

        .input-group input:focus {
            border-color: var(--primary);
            outline: none;
        }

        .goal-selector {
            margin-bottom: 0.5rem;
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .goal-selector label {
            color: var(--text-dim);
        }

        .goal-dropdown {
            background: #222;
            color: var(--primary);
            border: 1px solid #333;
            padding: 5px 10px;
            border-radius: 4px;
            font-size: 1rem;
            font-weight: bold;
            cursor: pointer;
        }

        .goal-dropdown:focus {
            outline: none;
            border-color: var(--primary);
        }
        
        .level-info {
            color: var(--text-dim);
            font-size: 1rem;
        }

        .bmi-result {
            display: flex;
            flex-direction: column;
            align-items: center;
            margin-top: 0.5rem;
        }

        .bmi-value {
            font-weight: bold;
            color: var(--primary);
        }

        .bmi-status {
            font-size: 0.8rem;
            padding: 2px 8px;
            border-radius: 10px;
            margin-top: 2px;
        }

        .bmi-status.healthy { background: rgba(0, 255, 0, 0.2); color: #4ade80; }
        .bmi-status.overweight { background: rgba(255, 165, 0, 0.2); color: #fbbf24; }
        .bmi-status.underweight { background: rgba(0, 0, 255, 0.2); color: #60a5fa; }
        .bmi-status.obese { background: rgba(255, 0, 0, 0.2); color: #f87171; }

        .schedule-grid {
           display: grid;
           grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
           gap: 1rem;
           margin-bottom: 3rem;
        }

        .day-card {
           background: var(--card-bg);
           padding: 1rem;
           border-radius: 8px;
           border: 1px solid transparent;
           transition: var(--transition);
        }

        .day-card:hover {
           border-color: var(--primary);
        }

        .day-header {
           display: flex;
           align-items: center;
           gap: 6px;
           color: var(--text-dim);
           font-size: 0.9rem;
           margin-bottom: 0.5rem;
        }

        .day-focus {
           font-weight: 600;
           color: var(--primary);
           font-size: 0.95rem;
        }

        .workout-group {
           margin-bottom: 3rem;
           background: var(--card-bg);
           padding: 2rem;
           border-radius: 12px;
        }

        .workout-group h3 {
           margin-bottom: 1.5rem;
           border-left: 4px solid var(--primary);
           padding-left: 1rem;
           font-size: 1.5rem;
        }

        .workout-table {
           width: 100%;
           border-collapse: collapse;
        }

        .workout-table th, .workout-table td {
           text-align: left;
           padding: 1rem;
           border-bottom: 1px solid #333;
        }

        .workout-table th {
           color: var(--text-dim);
           font-weight: 500;
           font-size: 0.9rem;
           text-transform: uppercase;
        }

        .workout-table td {
           font-size: 1.1rem;
        }

        .workout-table tr:last-child td {
           border-bottom: none;
        }

        .combined-note {
           text-align: center;
           padding: 3rem;
           background: var(--card-bg);
           border-radius: 12px;
        }

        .combined-note p {
           margin-top: 1rem;
           font-size: 1.2rem;
           color: var(--text-dim);
        }

        .diet-card {
           background: #2A2A2A;
           padding: 2rem;
           border-radius: 12px;
           display: flex;
           justify-content: space-between;
           align-items: center;
        }

        @media (max-width: 768px) {
           .diet-card, .section-header-row {
              flex-direction: column;
              gap: 1rem;
              text-align: center;
           }
        }

        .day-card.is-today {
            border-color: var(--primary);
            background: rgba(243, 188, 18, 0.05); /* Subtle gold tint */
        }

        .day-card.is-selected {
            background: var(--primary);
            color: #000;
        }

        .day-card.is-selected .day-header,
        .day-card.is-selected .day-focus {
            color: #000;
        }

        .day-card:hover {
            cursor: pointer;
            border-color: var(--primary);
        }

        /* New Styles */
        .day-card.active-day {
            border-color: var(--primary);
            background: rgba(243, 188, 18, 0.1);
        }

        .section-header-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 2rem;
        }

        .toggle-container {
            display: flex;
            align-items: center;
            gap: 1rem;
            color: var(--text-dim);
        }

        .toggle-container span.active {
            color: var(--primary);
            font-weight: bold;
        }

        .switch {
          position: relative;
          display: inline-block;
          width: 50px;
          height: 24px;
        }

        .switch input { 
          opacity: 0;
          width: 0;
          height: 0;
        }

        .slider {
          position: absolute;
          cursor: pointer;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: #333;
          transition: .4s;
        }

        .slider:before {
          position: absolute;
          content: "";
          height: 16px;
          width: 16px;
          left: 4px;
          bottom: 4px;
          background-color: white;
          transition: .4s;
        }

        input:checked + .slider {
          background-color: var(--primary);
        }

        input:checked + .slider:before {
          transform: translateX(26px);
        }

        .slider.round {
          border-radius: 34px;
        }

        .slider.round:before {
          border-radius: 50%;
        }

        .diet-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 1.5rem;
        }

        .meal-card {
            background: var(--card-bg);
            padding: 1.5rem;
            border-radius: 8px;
            border-left: 3px solid var(--primary);
        }

        .meal-title {
            display: block;
            color: var(--text-dim);
            font-size: 0.9rem;
            margin-bottom: 0.5rem;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }

        .meal-item {
            font-size: 1.1rem;
            color: #fff;
            line-height: 1.4;
        }

        .calorie-card {
            background: linear-gradient(135deg, rgba(244, 208, 63, 0.1), rgba(244, 208, 63, 0.05));
            border: 1px solid var(--primary);
            border-radius: 12px;
            padding: 1.5rem;
            margin-bottom: 2rem;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 2rem;
        }

        .cal-info h3 {
            color: var(--primary);
            font-size: 1rem;
            margin-bottom: 0.5rem;
            text-transform: uppercase;
        }

        .cal-value {
            font-size: 2.5rem;
            font-weight: 800;
            color: #fff;
        }

        .cal-note {
            text-align: right;
            max-width: 60%;
        }

        .cal-note p {
            color: var(--text-light);
            font-size: 1rem;
        }

        @media (max-width: 768px) {
            .calorie-card {
                flex-direction: column;
                text-align: center;
                gap: 1rem;
            }
            .cal-note {
                text-align: center;
                max-width: 100%;
            }
        }
      `}</style>
        </div>
    );
};

export default Dashboard;
