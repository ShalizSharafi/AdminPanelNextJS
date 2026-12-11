'use client'

import React from 'react'
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const COLORS = ['#3a6ea5', '#c0c0c0', '#ff6700']

export default function OrderStatusChart({ data }) {

  return (
    <div className="w-full rounded-2xl bg-white p-5 shadow-sm">
      <div className="mb-6">
        <h2 className="text-lg font-semibold">Orders Status</h2>
        <p className="text-sm text-muted-foreground">
          Distribution of orders
        </p>
      </div>

      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="status"
              cx="50%"
              cy="50%"
              outerRadius={120}
              label
            >
              {data?.map((entry, index) => (
                <Cell
                  key={entry.status}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>

            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}