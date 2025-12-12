import { useEffect, useMemo, useState } from "react";
import type { GenderFilter } from "../models/user";
import { Alert, Box, Button } from "@mui/material";
import { useDebounce } from "../hooks/debounce";
import GenderToggleButton from "./toggle-group";
import { TableLoader, UserTable } from "./table";
import { SearchBar } from "./searchBar";
import { Pagination } from "./pagination";
import { useUsers } from "../hooks/useUsers";

export const UserDirectory = () => {

  const { users, loading, error } = useUsers();

  const [search, setSearch] = useState("");
  const [gender, setGender] = useState<GenderFilter>("all");
  const [currentPage, setCurrentPage] = useState(1);

  const usersPerPage = 10;
  const debouncedSearch = useDebounce({ value: search, delay: 500 });

  const filteredUsers = useMemo(() => {
    const usersByGender = gender !== 'all' ? users.filter((user) => user.gender === gender) : users;
    return usersByGender.filter(user => user.name.toLowerCase().includes(debouncedSearch.toLowerCase()))
  }, [users, debouncedSearch, gender])

  const currentPageUsers = useMemo(() => {
    const indexOfLastUser = currentPage * usersPerPage;
    const indexOfFirstUser = indexOfLastUser - usersPerPage;
    const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);
    return currentUsers;
  }, [filteredUsers, currentPage])

  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);
  const isTableVisible = !loading && !error && currentPageUsers.length > 0;
  const isNoResults = !loading && !error && filteredUsers.length > 0 && currentPageUsers.length === 0;
  const isInitialLoading = loading && users.length === 0;

  useEffect(() => {
    const maxPages = Math.ceil(filteredUsers.length / usersPerPage);
    if (currentPage > maxPages) {
      setCurrentPage(maxPages);
    }
    if (filteredUsers.length === 0) {
      setCurrentPage(1);
    }
  }, [filteredUsers])

  const reset = () => {
    setSearch("");
    setGender("all");
    setCurrentPage(1);
  }

  return (
    <>
      <h1>User Directory</h1>
      <Box mb={2} px={2} display={'flex'} gap={2}>
        <SearchBar search={search} setSearch={setSearch} />
        <GenderToggleButton setGender={setGender} gender={gender} />
        <Button variant="contained" disabled={search === "" && gender === "all"} onClick={() => { reset() }}>Reset</Button>
      </Box>
      {isInitialLoading && (
        <TableLoader />
      )}
      {error && <Alert severity="error" sx={{ mb: 2 }}>
        Failed to load users: {error}
      </Alert>}
      {isNoResults && (
        <Alert severity="info" sx={{ mb: 2 }}>
          No users found matching your criteria.
        </Alert>
      )}
      {isTableVisible && (
        <Box p={2} >
          <UserTable users={currentPageUsers} />
          <Pagination currentPage={currentPage} setCurrentPage={setCurrentPage} totalPages={totalPages} />
        </Box>
      )}
    </>
  );
};
