"use client"
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import redirectHard from '@/lib/redirectHard'
import { usePathname, useSearchParams } from 'next/navigation'
import SearchInput from '@/components/atoms/SearchInput'

function SearchOrders() {
    const searchParams = useSearchParams()
    const initialSearchTerm = searchParams.get('search') || ''

    const [searchTerm, setSearchTerm] = useState(initialSearchTerm)
    const pathname = usePathname()

    const onClick = () => {
        redirectHard(`${pathname}?page=${1}&search=${encodeURIComponent(searchTerm)}`)
    }

    return (
        <div className="flex flex-row">
            <SearchInput className="flex-grow" value={searchTerm} onChange={e => setSearchTerm(e)} />
            <Button className="flex-shrink-0" onClick={() => onClick()}>Search</Button>
        </div>
    )


}

export default SearchOrders