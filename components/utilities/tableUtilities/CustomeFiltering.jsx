
import React from 'react'
import { ArrowUp, ArrowDown } from 'lucide-react'

export default function CustomeFiltering({table,bgcolor,textColor,tableName}) {

  if(tableName === 'reports') return null
  const sortableColumns = table.getAllLeafColumns().filter((column) =>
    column.getCanSort() &&
    !['id', 'image', 'relavantproducts', 'actions'].includes(column.id)
  )

  return (
    <div className="flex  flex-wrap justify-end gap-3">
      {sortableColumns.map((column) => {
        const header = typeof column.columnDef.header === 'string'
          ? column.columnDef.header
          : column.id

        const sorted = column.getIsSorted()

        return (
          <button
            key={column.id}
            onClick={() => column.toggleSorting(sorted === 'asc')}
            className={` cursor-pointer duration-400 text-white flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium ${bgcolor} ${textColor} hover:opacity-80 transition-opacity`}
          >
            sort by {header}

            {sorted === 'asc' ? (
              <ArrowUp size={15} />
            ) : sorted === 'desc' ? (
              <ArrowDown size={15} />
            ) : null}
          </button>
        )
      })}
    </div>
  )
}
