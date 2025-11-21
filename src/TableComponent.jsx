import React from 'react'
import { Table } from "@chakra-ui/react"

function TableComponent({ size, columns, data }) {
  return (
    <Table.Root key={size} size={size}>
      <Table.Header>
        <Table.Row>
          {columns.map((column) => (
            <Table.ColumnHeader 
              key={column.name}
              textAlign={column.align || 'start'}
            >
              {column.name}
            </Table.ColumnHeader>
          ))}
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {data.map((item, index) => (
          <Table.Row key={item.id || index}>
            {columns.map((column) => (
              <Table.Cell 
                key={column.name}
                textAlign={column.align || 'start'}
              >
                {item[column.key] ?? ''}
              </Table.Cell>
            ))}
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  )
}

export default TableComponent
