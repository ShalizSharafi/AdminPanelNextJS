import React from 'react'
import PagesTitle from '../utilities/PagesTitle'
import CustomeTable from '../utilities/tableUtilities/CustomeTable'
import { Card,CardTitle,CardHeader,CardContent } from '../ui/card'
import { Separator } from '@base-ui/react'

import TopCategoriesChart from '../dashboardLayout/dashboardAnalytics/TopCategoriesChart'
import TopProductsChart from '../dashboardLayout/dashboardAnalytics/TopProductsChart'

///the data comes inside the layout
export default function ProductsMainLayout({products,topCategories,topProducts}) {
 const tableHeadColumns = [
  {
    accessorKey: 'id',
    header: 'ID',
  },
  {
    accessorKey: 'image',
    header: 'Icon/Image',
  },
  {
    accessorKey: 'name',
    header: 'Product Name',
  },
  {
    accessorKey: 'category_id',
    header: 'Category',
  },
  {
    accessorKey: 'price',
    header: 'Price',
  },
  {
    accessorKey: 'stock',
    header: 'Stock',
  },
  {
    accessorKey: 'rating',
    header: 'Rating',
  },
  {
    accessorKey: 'brand',
    header: 'Brand',
  },
  {
    accessorKey: 'created_at',
    header: 'Date',
  },
]
  return(
    <div className='w-full rounded-2xl bg-white p-5'>
    <PagesTitle textColor='text-brandBlue' topic='products'/>
    <Card className={`mt-5`}>
      <CardHeader>
        <CardTitle>Categories's Analytics</CardTitle>
      </CardHeader>
      <Separator/>
      <CardContent>
        <div className='grid gap-5  w-full grid-cols-1 lg:grid-cols-2'>
          <TopCategoriesChart data={topCategories}/>
          <TopProductsChart data={topProducts}/>
          </div>
      </CardContent>
    </Card>
    <CustomeTable columns={tableHeadColumns} data={products} bgcolor='bg-brandBlue' strokecolor='#60ADC9' topic='products' borderColor='border-brandBlue' tableName='products'/>
    </div>

  )
}




