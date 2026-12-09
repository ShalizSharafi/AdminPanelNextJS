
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

export default function DynamicOrderBase({src,category,productname,shortdesc,brandname}) {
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
              <DynamicProductsSmallInfos category={category} brandname={brandname}/>
            </div>
          </div>
        </CardContent>
      </Card>

       <Card>
        <CardHeader>
          <CardTitle>Order History</CardTitle>
        </CardHeader>
        <div className='w-full flex p-5'>
{/* {It should show the products belonging to this specific order} */}
       <CustomeTable/>
        </div>
        </Card>
    </>
  )
}
