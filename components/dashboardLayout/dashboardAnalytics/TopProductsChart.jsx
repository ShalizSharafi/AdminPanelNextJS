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

export default function TopProductsChart({ data,tableName }) {
  return (
    <div className={`w-full rounded-2xl bg-white p-5 shadow-sm ${tableName === 'categories' ? 'col-span-2' :''}`}>
      <div className="mb-6">
        <h2 className="text-lg font-semibold">Top Products</h2>
        <p className="text-sm text-muted-foreground">
          Best-selling products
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
              fill={`${tableName === 'categories' ? '#ff6b6b': '#d98ca6'}`}
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}