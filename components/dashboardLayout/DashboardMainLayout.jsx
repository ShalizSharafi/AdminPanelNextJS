import React from 'react'
import DashboardTop from './DashboardTop'
import OrderStatusChart from './dashboardAnalytics/OrderStatusChart'
import RevenueChart from './dashboardAnalytics/RevenueChart'
import TopCategoriesChart from './dashboardAnalytics/TopCategoriesChart'
import TopProductsChart from './dashboardAnalytics/TopProductsChart'
import { getAnalytics } from '@/lib/API/getAnalytics'
import SalesPerformanceChart from './dashboardAnalytics/SalesPerformanceChart'

export default async function DashboardMainLayout() {
  const {orderStatus,
              orders,
              revenueByMonth,
              topCategories,
              topProducts,
              salesPerformance,
              totalSales,
              totalOrders,
              pendingOrders,
              cancelledOrders,
              totalProducts,
              productsSold,
              averageOrderValue,
              totalCustomers} = await getAnalytics() //We're extracting the orderStatus property from  getAnalytics()
  return (
    <section className='w-full content-start flex rounded-2xl gap-5 flex-wrap min-h-screen bg-white p-5'>
    <div className='w-full'>
      {/* {wrapped components come here} */}
      <DashboardTop metrics={{ totalSales,
    totalOrders,
    totalCustomers,
    pendingOrders,
    cancelledOrders,
    totalProducts,
    productsSold,
    averageOrderValue,}}/>
    </div>
    <div className='grid gap-5  w-full grid-cols-1 lg:grid-cols-2'>
      <OrderStatusChart data={orderStatus}/>
      <TopCategoriesChart data={topCategories}/>
      <SalesPerformanceChart data={salesPerformance}/>
      <RevenueChart data={revenueByMonth}/>
      <TopProductsChart data={topProducts}/>
      </div>
      <div className='w-full'>
      {/* order table, then by clicking on view we are going to be able to track the user's orders history, like what they have ordered. */}
      </div>
    </section>
  )
}
