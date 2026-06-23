import React from 'react'
import { Clock } from 'lucide-react'

const activities = [
  {
    id: "#3847",
    customer: "John Smith",
    product: 'MacBook Pro 16"',
    amount: "$2,399",
    status: "completed",
    date: "2024-01-15",
  },
  {
    id: "#3848",
    customer: "Sarah Johnson",
    product: "iPhone 15 Pro",
    amount: "$1,199",
    status: "pending",
    date: "2024-01-15",
  },
  {
    id: "#3849",
    customer: "Mike Wilson",
    product: "AirPods Pro",
    amount: "$249",
    status: "completed",
    date: "2024-01-14",
  },
  {
    id: "#3850",
    customer: "Emily Davis",
    product: "iPad Air",
    amount: "$599",
    status: "cancelled",
    date: "2024-01-14",
  },
];

const getStatusColor = (status) => {
  switch (status) {
    case "completed": return "bg-emerald-100 dark:bg-emerald-900/30";
    case "pending": return "bg-yellow-100 dark:bg-yellow-900/30";
    case "cancelled": return "bg-red-100 dark:bg-red-900/30";
    default: return "bg-slate-100 dark:bg-slate-800";
  }
};

function ActivityFeed() {
  return (
    <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50">
      <div className="p-6 border-b border-slate-200/50 dark:border-slate-700/50 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-slate-800 dark:text-white">Activity Feed</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">Recent system activities</p>
        </div>
        <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">View All</button>
      </div>
      <div className="p-6">
        <div className="space-y-4">
          {activities.map((activity) => (
            <div
              key={activity.id}
              className="flex items-start space-x-4 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
            >
              <div className={`p-2 rounded-lg ${getStatusColor(activity.status)}`} />
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-semibold text-slate-800 dark:text-white">
                  {activity.customer} — {activity.product}
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 truncate">
                  Order {activity.id} · {activity.amount} · {activity.status}
                </p>
                <div className="flex items-center space-x-1 mt-1">
                  <Clock className="w-3 h-3 text-slate-400" />
                  <span className="text-xs text-slate-500 dark:text-slate-400">{activity.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ActivityFeed