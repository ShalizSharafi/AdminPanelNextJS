import React from 'react'
import DynamicProductsInfo from './DynamicProductsInfo'
import DynamicProductsDescription from './DynamicProductsDescription'
import DynamicProductsSmallInfos from './DynamicProductsSmallInfos'
import { Card } from '@/components/ui/card'
import { CardHeader } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { CardContent } from '@/components/ui/card'
import ProductDetailsImage from './ProductDetailsImage'
import { CardTitle } from '@/components/ui/card'
import CustomeTable from '../tableUtilities/CustomeTable'

export default function DynamicProductsBasicInfo({src,category,productname,shortdesc,brandname,orderHistory,price,stock,rating}) {
  const tableHeadColumns = [
  {
    accessorKey: 'times_ordered',
    header: 'Times Ordered',
  },
  {
    accessorKey: 'total_revenue',
    header: 'Total Revenue',
  },
  {
    accessorKey: 'customers',
    header: 'Customers',
  },
]
  return (
    <>
    <Card>
        <CardHeader>
          <CardTitle>Basic Information</CardTitle>
        </CardHeader>
        <Separator />
        <CardContent className="pt-6">
          <div className="flex flex-col gap-6 md:flex-row">
            <ProductDetailsImage src={src}/>
              <div className="flex flex-1 flex-col gap-4">
              <DynamicProductsInfo category={category} productname={productname}/>
              <DynamicProductsDescription shortdesc={shortdesc}/>              
              <Separator />
              <DynamicProductsSmallInfos price={price} category={category} brandname={brandname} stock={stock} rating={rating}/>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className={`mt-5`}>
        <CardHeader>
          <CardTitle>Basic Details</CardTitle>
        </CardHeader>
         <Separator />
         <div className='flex  flex-wrap w-full p-5'>
                 <CustomeTable columns={tableHeadColumns} data={orderHistory} bgcolor='bg-[#b3001b]' strokecolor='#7ea3cc' topic="Product Details" borderColor='border-[#255c99]' textColor='text-[#262626]' tableName='product'/>
                </div>
      </Card>
    </>
  )
}
