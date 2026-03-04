import React from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Legend
} from 'recharts';
import { TrendingUp, PieChart as PieChartIcon } from 'lucide-react';
import './NutritionCharts.css';

const calorieData = [
    { day: 'Mon', calories: 2100 },
    { day: 'Tue', calories: 1900 },
    { day: 'Wed', calories: 2200 },
    { day: 'Thu', calories: 1850 },
    { day: 'Fri', calories: 2400 },
    { day: 'Sat', calories: 2100 },
    { day: 'Sun', calories: 2000 },
];

const macroData = [
    { name: 'Proteins', value: 30, color: '#fb923c' },
    { name: 'Carbs', value: 45, color: '#818cf8' },
    { name: 'Fats', value: 25, color: '#f472b6' },
];

const NutritionCharts = () => {
    return (
        <div className="nutrition-container">
            <header className="dashboard-header">
                <h1>Nutrition Analysis</h1>
                <p>Your performance and nutrition breakdown over the last 7 days.</p>
            </header>

            <div className="charts-grid">
                <div className="chart-card">
                    <h3><TrendingUp size={20} className="logo-icon" /> Weekly Calorie Intake</h3>
                    <div style={{ width: '100%', height: 300 }}>
                        <ResponsiveContainer>
                            <BarChart data={calorieData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="day" axisLine={false} tickLine={false} />
                                <YAxis axisLine={false} tickLine={false} />
                                <Tooltip
                                    cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }}
                                    contentStyle={{ backgroundColor: '#1c1c1e', border: 'none', borderRadius: '8px' }}
                                />
                                <Bar dataKey="calories" fill="#4ade80" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="chart-card">
                    <h3><PieChartIcon size={20} className="logo-icon" /> Macro Distribution</h3>
                    <div style={{ width: '100%', height: 300 }}>
                        <ResponsiveContainer>
                            <PieChart>
                                <Pie
                                    data={macroData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {macroData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1c1c1e', border: 'none', borderRadius: '8px' }}
                                />
                                <Legend iconType="circle" />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NutritionCharts;
