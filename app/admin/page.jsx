import DashboardMainLayout from '@/components/dashboardLayout/DashboardMainLayout'
import { createClient } from '@/lib/supabaseServer'
import { connection } from 'next/server'
import React, { Suspense } from 'react'
import { getAnalytics } from '@/lib/API/getAnalytics'

export const metadata = {
  title: 'Dashboard | Hourglass - Admin Dashboard',
}

export async function Dashboard() {
  await connection()
  const {
  orderStatus,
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
  recentOrders,
  totalCustomers,
} = await getAnalytics()
  const supabase = await createClient()
  const {data:orders,error} = await supabase.from('orders').select('id,customer,status,total,date')
  if(error) throw new Error (error.message)
  return (
    
    <div className='mt-20 p-5 lg:p-10 bg-homedashboardbg'>
      <DashboardMainLayout
  orderStatus={orderStatus}
  revenueByMonth={revenueByMonth}
  topCategories={topCategories}
  topProducts={topProducts}
  salesPerformance={salesPerformance}
  totalSales={totalSales}
  totalOrders={totalOrders}
  pendingOrders={pendingOrders}
  cancelledOrders={cancelledOrders}
  totalProducts={totalProducts}
  productsSold={productsSold}
  averageOrderValue={averageOrderValue}
  recentOrders={recentOrders}
  totalCustomers={totalCustomers}
/>
    </div>
  )
}


export default function page() {
  return (
    <Suspense fallback={<p>is loading</p>}>
      <Dashboard/>
    </Suspense>
  )
}



// https://sellzy-dashboard-next.netlify.app/signin