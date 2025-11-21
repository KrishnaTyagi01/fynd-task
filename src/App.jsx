import './App.css'
import React, {useEffect, useState, useMemo} from 'react'
import { Stack, Button, HStack, Text } from "@chakra-ui/react"
import TableComponent from './TableComponent'

function App() {

  const [items, setItems] = useState([])
  const [currentPage, setCurrentPage] = useState(1)
  const [searchFilter, setSearchFilter] = useState('')
  const [cityFilter, setCityFilter] = useState('')
  const pageSize = 10

  const cities = ['New York', 'Delhi', 'Mumbai', 'Agra', 'Bangalore']

  console.log('items:', items)

  // Filter items based on search and city
  const filteredItems = useMemo(() => {
    return items.filter(item => {
      const matchesSearch = searchFilter === '' || 
        item.firstName?.toLowerCase().includes(searchFilter.toLowerCase()) ||
        item.email?.toLowerCase().includes(searchFilter.toLowerCase())
      
      const matchesCity = cityFilter === '' || 
        item.address?.city?.toLowerCase() === cityFilter.toLowerCase()
      
      return matchesSearch && matchesCity
    })
  }, [items, searchFilter, cityFilter])

  // Calculate paginated items
  const startIndex = (currentPage - 1) * pageSize
  const endIndex = startIndex + pageSize
  const paginatedItems = filteredItems.slice(startIndex, endIndex)
  const totalPages = Math.ceil(filteredItems.length / pageSize)

  // Transform data for table - extract values based on column keys
  const tableData = useMemo(() => {
    return paginatedItems.map(item => ({
      id: item.id,
      name: item.firstName,
      email: item.email,
      age: item.age,
      company: item.company?.name || '',
      city: item.address?.city || ''
    }))
  }, [paginatedItems])

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1)
  }, [searchFilter, cityFilter])

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1)
    }
  }

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1)
    }
  }
  useEffect(() => {
    fetch('https://dummyjson.com/users')
      .then(response => response.json())
      .then(data => {
        setItems(data.users || [])
      })
      .catch(error => {
        console.error('Error fetching users:', error)
      })
  }, [])
  

  return (
  <div>
      <h2></h2>
      <div>
        <div style={{display:'flex', alignItems:'center'}}>
          <input 
            type="text" 
            placeholder="Search by name or email"
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            style={{ marginBottom: '16px', padding: '8px', width: '100%' }}
          />
          <select 
            placeholder="Select a city"
            value={cityFilter}
            onChange={(e) => setCityFilter(e.target.value)}
            style={{ padding: '8px', width: '100%' }}
          >
            <option value="">Select a city</option>
            {cities.map((city) => (
              <option key={city} value={city.toLowerCase()}>
                {city}
              </option>
            ))}
          </select>
        </div>

        <Stack gap="10">
          <TableComponent 
            size="md"
            columns={[
              { name: 'Name', key: 'name', align: 'start' },
              { name: 'Email', key: 'email', align: 'start' },
              { name: 'Age', key: 'age', align: 'end' },
              { name: 'Company', key: 'company', align: 'end' },
              { name: 'City', key: 'city', align: 'end' }
            ]}
            data={tableData}
          />
        </Stack>
      </div>

      <div>
        <HStack gap="4" justify="center" mt="4">
          <Button 
            onClick={handlePrevPage} 
            disabled={currentPage === 1}
            variant="outline"
          >
            Prev
          </Button>
          <Text>Page {currentPage} of {totalPages || 1}</Text>
          <Button 
            onClick={handleNextPage} 
            disabled={currentPage >= totalPages}
            variant="outline"
          >
            Next
          </Button>
        </HStack>
      </div>
  </div>
  )
}

export default App
