import { Box, Button, Typography } from "@mui/material";
import { memo } from "react";

interface PaginationProps {
    currentPage: number;
    setCurrentPage: (page: number) => void;
    totalPages: number;
}

export const Pagination = memo(({ currentPage, setCurrentPage, totalPages }: PaginationProps) => {

    return (
        <Box display="flex" justifyContent="center" alignItems="center" gap={2} mt={2}>
            <Button disabled={currentPage === 1} onClick={() => setCurrentPage(currentPage - 1)}>Previous</Button>
            <Typography>Page {currentPage} of {totalPages}</Typography>
            <Button disabled={currentPage === totalPages} onClick={() => setCurrentPage(currentPage + 1)}>Next</Button>
        </Box>
    )
})

Pagination.displayName = 'Pagination';