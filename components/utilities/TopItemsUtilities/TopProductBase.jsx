import React from 'react'
import { Card,CardContent,CardHeader,CardTitle } from '@/components/ui/card'
import CustomeTable from '../tableUtilities/CustomeTable'
import TopProductsImages from './TopProductsImages'
import { Separator } from '@/components/ui/separator'

export default function TopProductBase({products}) {
  const tableHeadColumns = [
  { accessorKey: 'id', header: 'Product ID' },
  { accessorKey: 'name', header: 'Product' },
  { accessorKey: 'brand', header: 'Brand' },
  { accessorKey: 'price', header: 'Price' },
  { accessorKey: 'stock', header: 'Stock' },
  { accessorKey: 'quantitySold', header: 'Units Sold' },
]

  return (
    <>
    <Card>
        <CardHeader>
          <CardTitle>Top Products</CardTitle>
        </CardHeader>
        <Separator />
        <CardContent className="pt-6">
          <TopProductsImages products={products}/>
        </CardContent>
      </Card>

         <Card className={`mt-5`}>
        <CardHeader>
          <CardTitle>Top Products detail</CardTitle>
        </CardHeader>
        <Separator />
         <div className='flex flex-wrap w-full p-5'>
        <CustomeTable columns={tableHeadColumns} data={products} bgcolor='bg-[#a5be00]' strokecolor='#679436' topic="user's order statistics" borderColor='border-[#427aa1]' tableName='products'/>
         </div>
        </Card>
    </>
  )
}
