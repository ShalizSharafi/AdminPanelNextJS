import React from 'react'
import { Card } from '@/components/ui/card'
import { CardHeader } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { CardContent } from '@/components/ui/card'
import { CardTitle } from '@/components/ui/card'
import DynamicUserInfo from './DynamicUserInfo'
import DynamicUserDetails from './DynamicUserDetails'
import DynamicUserColorfulCards from './DynamicUserColorfulCards'
import CustomeTable from '../tableUtilities/CustomeTable'

export default function DynamicUserBase({orderCount,colorfulNumber,colorfulPercentage,user}) {
  return (
    <>
    <Card>
        <CardHeader>
          <CardTitle>Basic Information</CardTitle>
        </CardHeader>
        <Separator />
        <CardContent className="pt-6">
          <div className="flex flex-col gap-6 md:flex-row">
              <div className="flex flex-1 flex-col gap-4">
              <DynamicUserInfo orderCount={orderCount} user={user}/>
              <Separator />
              <DynamicUserDetails user={user}/>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle> User's Order History</CardTitle>
        </CardHeader>
        <Separator />
        <div className='grid grid-cols-2 w-full gap-5 p-5 lg:grid-cols-3'>
              <DynamicUserColorfulCards colorfulPercentage={colorfulPercentage} colorfulNumber={colorfulNumber}/>
        </div>
        </Card>

         <Card>
        <CardHeader>
          <CardTitle>User's Order History Details</CardTitle>
        </CardHeader>
        <Separator />
         <div className='flex w-full p-5'>
        <CustomeTable columns={tableHeadColumns} data={orders} bgcolor='#D0DFC5' strokecolor='#D0DFC5' topic='orders' borderColor='border-[#D0DFC5]' tableName='orders'/>
         </div>
        </Card>
    </>
  )
}
