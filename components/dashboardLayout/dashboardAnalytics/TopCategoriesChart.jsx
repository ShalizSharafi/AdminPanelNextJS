'use client'

import React from 'react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

export default function TopCategoriesChart({ data }) {
  return (
    <div className="w-full rounded-2xl bg-white p-5 shadow-sm">
      <div className="mb-6">
        <h2 className="text-lg font-semibold">Top Categories</h2>
        <p className="text-sm text-muted-foreground">
          Sales by category
        </p>
      </div>

      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />

            <Bar
              dataKey="sold"
              fill="#BED8F9"
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}