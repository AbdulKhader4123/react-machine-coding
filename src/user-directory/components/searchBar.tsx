import { TextField } from "@mui/material";
import { memo } from "react";

interface SearchBarProps {
    search: string;
    setSearch: (search: string) => void;
}

export const SearchBar = memo(({ search, setSearch }: SearchBarProps) => {
    return (
        <TextField sx={{ width: '300px' }} fullWidth id="outlined-basic" label="search by name" variant="outlined" value={search} onChange={(e) => setSearch(e.target.value)} />
    )
})

SearchBar.displayName = 'SearchBar';

// The Only Potential Pitfall (Which You Avoided):
// If you were passing a custom function as a prop (e.g., onSearchClick), you would need to wrap that function in useCallback 
// in the parent component to stabilize its reference. Since you are correctly passing the stable setSearch setter,
//  you are safe!