import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react'

interface PaginationProps {
    currentPage: number
    totalPages: number
    onPageChange: (page: number) => void
}

export function CustomerPagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
    const maxVisiblePages = 5

    const getPageNumbers = () => {
        if (totalPages <= maxVisiblePages) {
            return Array.from({ length: totalPages }, (_, i) => i + 1)
        }

        const leftSiblingIndex = Math.max(currentPage - 1, 1)
        const rightSiblingIndex = Math.min(currentPage + 1, totalPages)

        const shouldShowLeftDots = leftSiblingIndex > 2
        const shouldShowRightDots = rightSiblingIndex < totalPages - 2

        if (!shouldShowLeftDots && shouldShowRightDots) {
            const leftItemCount = 3
            return [...Array.from({ length: leftItemCount }, (_, i) => i + 1), "...", totalPages]
        }

        if (shouldShowLeftDots && !shouldShowRightDots) {
            const rightItemCount = 3
            return [1, "...", ...Array.from({ length: rightItemCount }, (_, i) => totalPages - rightItemCount + i + 1)]
        }

        if (shouldShowLeftDots && shouldShowRightDots) {
            return [1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages]
        }

        return []
    }

    return (
        <nav className="flex items-center justify-center space-x-2" aria-label="Pagination">
            <Button
                variant="outline"
                size="icon"
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
            >
                <span className="sr-only">Previous page</span>
                <ChevronLeft className="h-4 w-4" />
            </Button>
            {getPageNumbers().map((pageNumber, index) => (
                pageNumber === "..." ? (
                    <Button key={`ellipsis-${index}`} variant="outline" size="icon" disabled>
                        <MoreHorizontal className="h-4 w-4" />
                    </Button>
                ) : (
                    <Button
                        key={pageNumber}
                        variant={currentPage === pageNumber ? "default" : "outline"}
                        onClick={() => onPageChange(pageNumber as number)}
                    >
                        {pageNumber}
                    </Button>
                )
            ))}
            <Button
                variant="outline"
                size="icon"
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
            >
                <span className="sr-only">Next page</span>
                <ChevronRight className="h-4 w-4" />
            </Button>
        </nav>
    )
}
