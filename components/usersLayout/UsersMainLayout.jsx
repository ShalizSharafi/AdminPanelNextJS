import React from 'react'
import PagesTitle from '../utilities/PagesTitle'
import CustomeTable from '../utilities/tableUtilities/CustomeTable'

export default function UsersMainLayout({users}) {
      const tableHeadColumns = [
  {
    accessorKey: 'id',
    header: 'ID',
  },
   {
    accessorKey: 'gender',
    header: 'Gender',
  },
  {
    accessorKey: 'name',
    header: 'User Name',
  },
  
  {
    accessorKey: 'email',
    header: 'Email',
  },
 
  {
    accessorKey: 'phone',
    header: 'Phone',
  },
  {
    accessorKey: 'city',
    header: 'City',
  },
  {
    accessorKey: 'country',
    header: 'Country',
  },
  {
    accessorKey: 'created_at',
    header: 'Date Joined',
  },
]
  
  return(
    <div className='w-full rounded-2xl bg-white p-5'>
    <PagesTitle textColor='text-pinkAwesome' topic='Users'/>
    <CustomeTable columns={tableHeadColumns} data={users} bgcolor='bg-pinkAwesome' strokecolor='#F37A96' topic='users' borderColor='border-pinkAwesome' tableName='users'/>
    </div>
  )
}




