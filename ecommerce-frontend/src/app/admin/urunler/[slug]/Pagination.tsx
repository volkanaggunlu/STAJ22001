'use client'

import { Button } from '@/components/ui/button'
import { getReviewsBySlug } from '@/ecommerce/products'
import redirectHard from '@/lib/redirectHard'
import { PagedReviews } from '@/lib/types/Review'
import { usePathname, useSearchParams } from 'next/navigation'

interface PaginationProps {
  totalPages: number
  currentPage: number
  setReviews: React.Dispatch<React.SetStateAction<PagedReviews>>
  slug: string
}

export default function Pagination({ totalPages, currentPage, setReviews, slug }: PaginationProps) {
  const pathname = usePathname()
  const params = useSearchParams()
  const searchTerm = params.get('search') || ''

  const handlePageChange = async (page: number) => {
    const _reviews = await getReviewsBySlug(slug, page, true)
    if (_reviews) {
      setReviews(_reviews)
    }
  }

  return (
    <div className="flex justify-center space-x-2 mt-4">

      <Button
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-3 py-1 rounded bg-gray-200"
      >
        Prev
      </Button>
      {currentPage !== 1 && currentPage > 3 &&
        <>
          <Button
            onClick={() => handlePageChange(1)}
            disabled={currentPage === 1}
            className="px-3 py-1 rounded bg-gray-200"
          >
            1
          </Button>
          {currentPage > 4 && <p>...</p>}
        </>
      }
      {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
        const page = currentPage - 2 + i;
        if (page > 0 && page <= totalPages) {
          return (
            <Button
              key={page}
              onClick={() => handlePageChange(page)}
              className={`px-3 py-1 rounded ${currentPage === page ? 'bg-black text-white' : 'bg-gray-200'
                }`}
            >
              {page}
            </Button>
          );
        }
        return null;
      })}
      {currentPage !== totalPages && currentPage < totalPages - 2 &&
        <>
          {currentPage < totalPages - 3 && <p>...</p>}
          <Button
            onClick={() => handlePageChange(totalPages)}
            disabled={currentPage === totalPages}
            className="px-3 py-1 rounded bg-gray-200"
          >
            {totalPages}
          </Button>
        </>
      }
      <Button
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-3 py-1 rounded bg-gray-200"
      >
        Next
      </Button>
    </div>
  )
}