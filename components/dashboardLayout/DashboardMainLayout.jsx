import React from 'react'
import DashboardTop from './DashboardTop'
import OrderStatusChart from './dashboardAnalytics/OrderStatusChart'
import RevenueChart from './dashboardAnalytics/RevenueChart'
import TopCategoriesChart from './dashboardAnalytics/TopCategoriesChart'
import TopProductsChart from './dashboardAnalytics/TopProductsChart'

export default function DashboardMainLayout() {
  return (
    <section className='w-full content-start flex rounded-2xl gap-5 flex-wrap min-h-screen bg-white p-5'>
    <div className='w-full'>
      {/* {wrapped components come here} */}
      <DashboardTop/>
    </div>
    <div className='grid gap-5  w-full grid-cols-2'>
      <OrderStatusChart/>
      <RevenueChart/>
      <TopCategoriesChart/>
      <TopProductsChart/>
      </div>
      <div className='w-full'>
      {/* order table, then by clicking on view we are going to be able to track the user's orders history, like what they have ordered. */}
      </div>
    </section>
  )
}
