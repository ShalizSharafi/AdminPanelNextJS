
'use client'

import React from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'

const formatCurrency = (value) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value)

export default function RevenueChart({ data }) {
  return (
    <div className="w-full rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-800">
          Revenue Overview
        </h2>
        <p className="text-sm text-gray-400 mt-1">
          Monthly completed and pending revenue
        </p>
      </div>

      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 10, right: 15, left: 15, bottom: 5 }}
          >
            <CartesianGrid
              strokeDasharray="4 4"
              stroke="#E9EEF2"
              vertical={false}
            />

            <XAxis
              dataKey="date"
              tick={{ fill: '#94A3B8', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              tickMargin={12}
            />

            <YAxis
              tickFormatter={formatCurrency}
              tick={{ fill: '#94A3B8', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              width={85}
            />

            <Tooltip
              contentStyle={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E9EEF2',
                borderRadius: '12px',
                padding: '12px',
                boxShadow: '0 4px 15px rgba(0,0,0,0.06)',
              }}
              formatter={(value, name) => [
                formatCurrency(value),
                name === 'completedRevenue'
                  ? 'Completed Revenue'
                  : 'Pending Revenue',
              ]}
              labelStyle={{
                color: '#64748B',
                fontWeight: 600,
                marginBottom: 6,
              }}
            />

            <Legend
              verticalAlign="top"
              align="right"
              iconType="circle"
              wrapperStyle={{
                paddingBottom: '20px',
                fontSize: '12px',
              }}
              formatter={(value) =>
                value === 'completedRevenue'
                  ? 'Completed'
                  : 'Pending'
              }
            />

            <Line
              type="monotone"
              dataKey="completedRevenue"
              stroke="#3a6ea5"
              strokeWidth={3}
              dot={{ r: 4, fill: '#3a6ea5', strokeWidth: 0 }}
              activeDot={{ r: 7, strokeWidth: 0 }}
            />

            <Line
              type="monotone"
              dataKey="pendingRevenue"
              stroke="#ff6700"
              strokeWidth={3}
              dot={{ r: 4, fill: '#ff6700', strokeWidth: 0 }}
              activeDot={{ r: 7, strokeWidth: 0 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
