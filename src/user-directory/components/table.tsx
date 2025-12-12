import { TableContainer, Table, TableHead, TableRow, TableCell, TableBody, Avatar, Paper, Skeleton } from "@mui/material"
import type { User } from "../models/user"
import { memo } from "react";

interface UserTableProps {
    users: User[];
}

export const UserTable = memo(({ users }: UserTableProps) => {
    return (
        <TableContainer component={Paper}>
            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell>Avatar</TableCell>
                        <TableCell>Name</TableCell>
                        <TableCell>Email</TableCell>
                        <TableCell>Gender</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {users.map((user) => (
                        <TableRow key={user.email} hover>
                            <TableCell>
                                <Avatar src={user.avatar} alt={user.name} />
                            </TableCell>
                            <TableCell>{user.name}</TableCell>
                            <TableCell>{user.email}</TableCell>
                            <TableCell sx={{ textTransform: 'capitalize' }}>
                                {user.gender}
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    )
})

UserTable.displayName = 'UserTable';

export const TableLoader = () => {
    return (
        <TableContainer component={Paper}>
            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell>Avatar</TableCell>
                        <TableCell>Name</TableCell>
                        <TableCell>Email</TableCell>
                        <TableCell>Gender</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {Array.from(new Array(10)).map((_, index) => (
                        <TableRow key={index}>
                            <TableCell>
                                <Skeleton variant="circular" width={40} height={40} />
                            </TableCell>
                            <TableCell>
                                <Skeleton variant="text" width="80%" />
                            </TableCell>
                            <TableCell>
                                <Skeleton variant="text" width="90%" />
                            </TableCell>
                            <TableCell>
                                <Skeleton variant="text" width="60%" />
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    )
}