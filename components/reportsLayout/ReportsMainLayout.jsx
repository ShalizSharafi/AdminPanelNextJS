import React from 'react'
import PagesTitle from '../utilities/PagesTitle'
import CustomeTable from '../utilities/tableUtilities/CustomeTable'
import { Card,CardTitle,CardHeader,CardContent } from '../ui/card'
import { Separator } from '@base-ui/react'
import RevenueChart from '../dashboardLayout/dashboardAnalytics/RevenueChart'
import TopProductsChart from '../dashboardLayout/dashboardAnalytics/TopProductsChart'
import TopCategoriesChart from '../dashboardLayout/dashboardAnalytics/TopCategoriesChart'
import SalesPerformanceChart from '../dashboardLayout/dashboardAnalytics/SalesPerformanceChart'
///the data comes inside the layout
export default function ReportsMainLayout({reports,revenueByMonth,topCategories,topProducts,salesPerformance}) {
  const tableHeadColumns = [
  { accessorKey: 'Total_Revenue', header: 'Total Revenue' },
  { accessorKey: 'Total_Orders', header: 'Total Orders' },
  { accessorKey: 'TotalProductsSold', header: 'Total Products Sold' },
  { accessorKey: 'AverageOrderValue', header: 'Average Order Value' },
  { accessorKey: 'TotalCustomers', header: 'Total Customers' },
  { accessorKey: 'Completed_Orders', header: 'Completed Orders' },
  { accessorKey: 'Pending_Orders', header: 'Pending Orders' },
  { accessorKey: 'Cancelled_Orders', header: 'Cancelled Orders' },
  { accessorKey: 'Top_Products', header: 'Top Products' },
]
const tableData = [reports]

  return(
    <div className='w-full rounded-2xl bg-white p-5'>
    <PagesTitle textColor='text-greenAwesome' topic='reports'/>
    <Card className={`mt-5`}>
      <CardHeader>
        <CardTitle>Order's Analytics</CardTitle>
      </CardHeader>
      <Separator/>
      <CardContent>
        <div className='grid gap-5  w-full grid-cols-1 lg:grid-cols-2'>
          <RevenueChart data={revenueByMonth}/>
          <TopCategoriesChart data={topCategories}/>
          <TopProductsChart data={topProducts}/>
          <SalesPerformanceChart tablenName='reports' data={salesPerformance}/>
          </div>
      </CardContent>
    </Card>
    <CustomeTable columns={tableHeadColumns} data={tableData} bgcolor='bg-greenAwesome' strokecolor='#6EE4C3' topic='reports' borderColor='border-greenAwesome' tableName='reports'/>
    </div>

  )
}




