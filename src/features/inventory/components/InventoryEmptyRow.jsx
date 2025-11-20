import React from 'react'

const InventoryEmptyRow = () => {
  return (
     <tr className=" last:table-row hidden odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700 border-gray-200">
      <th
        scope="row"
        colSpan={5}
        className="px-6 py-4  font-medium text-gray-900 whitespace-nowrap dark:text-white"
      >
        There is no products yet .....
      </th>
    </tr>
  )
}

export default InventoryEmptyRow