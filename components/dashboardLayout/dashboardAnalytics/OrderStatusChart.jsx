'use client'

import React from 'react'
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const COLORS = ['#088178', '#F5C451', '#E85D75']

export default function OrderStatusChart({ data }) {

  return (
    <div className="w-full rounded-2xl bg-white p-5 shadow-sm">
      <div className="mb-6">
        <h2 className="text-lg font-semibold">Order Status</h2>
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
              outerRadius={100}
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