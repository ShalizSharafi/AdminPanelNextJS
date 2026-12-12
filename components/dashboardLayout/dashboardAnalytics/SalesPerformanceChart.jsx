
'use client'

import React from 'react'
import {
  AreaChart,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'

export default function SalesPerformanceChart({ data,tablenName }) {
  const formatCurrency = (value) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(value)

  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null

    return (
      <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-xl">
        <p className="mb-3 font-semibold text-gray-800">{label}</p>

        {payload.map((item) => (
          <div
            key={item.dataKey}
            className="mb-2 flex items-center w-full justify-between gap-6 text-sm"
          >
            <span style={{ color: item.color }}>
              {item.name}
            </span>

            <span className="font-semibold text-gray-800">
              {item.dataKey === 'averageOrderValue'
                ? formatCurrency(item.value)
                : item.value}
            </span>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className={`w-full rounded-2xl border border-gray-100 bg-white p-6 shadow-sm  ${tablenName === 'reports' ? '' : 'lg:col-span-2'}`}>
      <div className="mb-8">
        <h2 className="text-xl font-bold text-gray-800">
          Sales Performance
        </h2>
        <p className="mt-1 text-sm text-gray-400">
          Monthly order trends and average order value
        </p>
      </div>

      <div className="h-[400px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 15, right: 15, left: 0, bottom: 5 }}
          >
            <defs>
              <linearGradient id="completedGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#08BFA5" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#08BFA5" stopOpacity={0.05} />
              </linearGradient>

              <linearGradient id="pendingGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFB02E" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#FFB02E" stopOpacity={0.05} />
              </linearGradient>

              <linearGradient id="cancelledGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FF5277" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#FF5277" stopOpacity={0.05} />
              </linearGradient>
            </defs>

            <CartesianGrid
              stroke="#E9EDF5"
              strokeDasharray="4 5"
              vertical={false}
            />

            <XAxis
              dataKey="date"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#9CA3AF', fontSize: 12 }}
              dy={10}
            />

            <YAxis
              yAxisId="orders"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#9CA3AF', fontSize: 12 }}
            />

            <YAxis
              yAxisId="value"
              orientation="right"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#9B6BFF', fontSize: 12 }}
              tickFormatter={(value) => `$${value}`}
            />

            <Tooltip content={<CustomTooltip />} />

            <Legend
              verticalAlign="top"
              align="right"
              iconType="circle"
              wrapperStyle={{ paddingBottom: '25px', fontSize: '12px' }}
            />

            <Area
              yAxisId="orders"
              type="monotone"
              dataKey="completed"
              name="Completed"
              stackId="orders"
              stroke="#08BFA5"
              strokeWidth={3}
              fill="url(#completedGradient)"
              activeDot={{ r: 6, strokeWidth: 0 }}
            />

            <Area
              yAxisId="orders"
              type="monotone"
              dataKey="pending"
              name="Pending"
              stackId="orders"
              stroke="#FFB02E"
              strokeWidth={3}
              fill="url(#pendingGradient)"
              activeDot={{ r: 6, strokeWidth: 0 }}
            />

            <Area
              yAxisId="orders"
              type="monotone"
              dataKey="cancelled"
              name="Cancelled"
              stackId="orders"
              stroke="#FF5277"
              strokeWidth={3}
              fill="url(#cancelledGradient)"
              activeDot={{ r: 6, strokeWidth: 0 }}
            />

            <Line
              yAxisId="value"
              type="monotone"
              dataKey="averageOrderValue"
              name="Average Order Value"
              stroke="#9B6BFF"
              strokeWidth={4}
              dot={{ r: 5, fill: '#9B6BFF', stroke: '#fff', strokeWidth: 2 }}
              activeDot={{ r: 8, fill: '#9B6BFF', stroke: '#fff', strokeWidth: 3 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
