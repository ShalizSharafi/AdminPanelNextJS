import React from 'react'
import { Card,CardTitle,CardContent,CardHeader } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import CustomeTable from '../tableUtilities/CustomeTable'
import RelatedProductsDetails from '../relatedProductsutilities/RelatedProductsDetails'

export default function BrandBase({sectionName,stats,products}) {
       const tableHeadColumns = [
  { accessorKey: 'id', header: 'Product ID' },
  { accessorKey: 'name', header: 'Product' },
  { accessorKey: 'category', header: 'category' },
  { accessorKey: 'image', header: 'Image' },
  { accessorKey: 'price', header: 'Price' },
  { accessorKey: 'stock', header: 'Stock' },
  { accessorKey: 'rating', header: 'rating' },
]
       const bgs = ['bg-[#30638e]','bg-[#d1495b]','bg-[#edae49]']

  return (
    <>
      <Card>
       <CardHeader>
        <CardTitle>Brand Statistics</CardTitle>
        <h3>{sectionName}</h3>
        </CardHeader>
        <Separator />
        <CardContent className="pt-6">
          <RelatedProductsDetails bgs={bgs} stats={stats}/>
        </CardContent>
      </Card>

      <Card className={`mt-5`}>
       <CardHeader>
        <CardTitle>{`All Products Under${sectionName}`}</CardTitle>
        </CardHeader>
        <Separator />
        <CardContent className="pt-6">
          <CustomeTable columns={tableHeadColumns} borderColor='border-[#30638e]' bgcolor='bg-[#00798c]' tableName='products' data={products} strokecolor='#d1495b' topic='All Brand Products'/>
        </CardContent>
      </Card>
      </>
  )
}
