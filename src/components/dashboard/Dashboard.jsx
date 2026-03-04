import React from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';
import { useNavigate } from 'react-router-dom';
import {
    Flame,
    Beef,
    Wheat,
    Droplets,
    Plus
} from 'lucide-react';
import './Dashboard.css';

const calorieData = [
    { day: 'Mon', calories: 2100 },
    { day: 'Tue', calories: 1900 },
    { day: 'Wed', calories: 2200 },
    { day: 'Thu', calories: 1850 },
    { day: 'Fri', calories: 2400 },
    { day: 'Sat', calories: 2100 },
    { day: 'Sun', calories: 2000 },
];

const StatCard = ({ title, value, unit, total, icon, className }) => {
    const percentage = (value / total) * 100;

    return (
        <div className={`stat-card ${className}`}>
            <div className="stat-header">
                <span className="stat-label">{title}</span>
                <div className="stat-icon">{icon}</div>
            </div>
            <div>
                <span className="stat-value">{value}</span>
                <span className="stat-label"> / {total} {unit}</span>
            </div>
            <div className="progress-container">
                <div className="progress-bar" style={{ width: `${percentage}%` }}></div>
            </div>
        </div>
    );
};

const Dashboard = () => {
    const navigate = useNavigate();
    const handleLogMeal = () => navigate('/tracker');
    const handleGeneratePlan = () => navigate('/planner');

    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <h1>Welcome back, John! 👋</h1>
                <p>You're 80% through your daily goal. Keep it up!</p>
            </header>

            <div className="stats-grid">
                <StatCard
                    title="Calories"
                    value={1850}
                    total={2200}
                    unit="kcal"
                    icon={<Flame size={20} />}
                    className="card-calories"
                />
                <StatCard
                    title="Protein"
                    value={120}
                    total={150}
                    unit="g"
                    icon={<Beef size={20} />}
                    className="card-protein"
                />
                <StatCard
                    title="Carbs"
                    value={180}
                    total={250}
                    unit="g"
                    icon={<Wheat size={20} />}
                    className="card-carbs"
                />
                <StatCard
                    title="Fats"
                    value={55}
                    total={70}
                    unit="g"
                    icon={<Droplets size={20} />}
                    className="card-fats"
                />
            </div>

            <div className="dashboard-content-grid">
                <div className="card-large activity-card">
                    <div className="card-header">
                        <h3>Weekly Activity</h3>
                        <span className="unit-label">Calories (kcal)</span>
                    </div>
                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={calorieData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--bg-tertiary)" />
                                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
                                <Tooltip
                                    cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }}
                                    contentStyle={{ backgroundColor: 'var(--bg-tertiary)', border: 'none', borderRadius: '8px', color: 'var(--text-primary)' }}
                                />
                                <Bar dataKey="calories" fill="var(--accent-primary)" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="card-medium quick-actions-card">
                    <h3>Quick Actions</h3>
                    <div className="actions-stack">
                        <button
                            onClick={handleLogMeal}
                            className="btn-primary"
                        >
                            <Plus size={18} /> Log Meal
                        </button>
                        <button
                            onClick={handleGeneratePlan}
                            className="btn-secondary"
                        >
                            Generate Plan
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
