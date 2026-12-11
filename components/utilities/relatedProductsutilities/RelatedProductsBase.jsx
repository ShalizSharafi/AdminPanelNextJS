import { Card,CardHeader,CardTitle,CardContent } from '@/components/ui/card'
import React from 'react'
import { Separator } from '@/components/ui/separator'
import RelatedProductsDetails from './RelatedProductsDetails'
import CustomeTable from '../tableUtilities/CustomeTable'

export default function RelatedProductsBase({categoryName,stats,products}) {
       const tableHeadColumns = [
  { accessorKey: 'id', header: 'Product ID' },
  { accessorKey: 'image', header: 'Image' },
  { accessorKey: 'name', header: 'Product' },
  { accessorKey: 'brand', header: 'Brand' },
  { accessorKey: 'price', header: 'Price' },
  { accessorKey: 'stock', header: 'Stock' },
]
       const bgs = ['bg-[#6259a6]','bg-[#216bb5]','bg-[#5b9b4f]']

  return (

      <>
      <Card>
       <CardHeader>
        <CardTitle>Category Details</CardTitle>
        <h3>{categoryName}</h3>
        </CardHeader>
        <Separator />
        <CardContent className="pt-6">
          <RelatedProductsDetails bgs={bgs} stats={stats}/>
        </CardContent>
      </Card>

      <Card className={`mt-5`}>
       <CardHeader>
        <CardTitle>Related Products</CardTitle>
        </CardHeader>
        <Separator />
        <CardContent className="pt-6">
          <CustomeTable columns={tableHeadColumns} borderColor='border-[#c84031]' bgcolor='bg-[#f37527]' tableName='products' data={products} strokecolor='#216bb5' topic='Relevant Products'/>
        </CardContent>
      </Card>
      </>
  )
}
