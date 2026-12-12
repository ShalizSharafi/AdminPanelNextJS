import React from 'react'
import PagesTitle from '../utilities/PagesTitle'
import CustomeTable from '../utilities/tableUtilities/CustomeTable'
import TopProductsChart from '../dashboardLayout/dashboardAnalytics/TopProductsChart'
import { Card,CardTitle,CardHeader,CardContent } from '../ui/card'
import { Separator } from '@base-ui/react'
///the data comes inside the layout
export default function CategoryMainLayout({categories,topCategories}) {
  const tableHeadColumns = [
  {
    accessorKey: 'id',
    header: 'ID',
  },
  {
    accessorKey: 'name',
    header: 'Category Name',
  },
  {
    accessorKey: 'relavantproducts',
    header: 'Related Products',
  },
  {
    accessorKey: 'created_at',
    header: 'Date',
  },
]
  return(
    <div className='w-full rounded-2xl bg-white p-5'>
    <PagesTitle textColor='text-yellowAwesome' topic='Categories'/>
    <Card className={`mt-5`}>
      <CardHeader>
        <CardTitle>Categories's Analytics</CardTitle>
      </CardHeader>
      <Separator/>
      <CardContent>
        <div className='grid gap-5  w-full grid-cols-1 lg:grid-cols-2'>
          <TopProductsChart tableName='categories' data={topCategories}/>
          </div>
      </CardContent>
    </Card>
    <CustomeTable columns={tableHeadColumns} data={categories} bgcolor='bg-yellowAwesome' strokecolor='#EED494' topic='categories' borderColor='border-yellowAwesome' tableName='categories'/>
    </div>

  )
}




