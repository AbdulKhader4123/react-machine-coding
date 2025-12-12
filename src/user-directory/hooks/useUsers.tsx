import { useEffect, useState } from "react";
import type { User } from "../models/user";
import { fetchUsersService } from "../services/userService";

export const useUsers = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const abortController = new AbortController();
        const signal = abortController.signal;
        const fetchUsers = async () => {
            setLoading(true);
            try {
                const response = await fetchUsersService({ signal });
                setUsers(response);
                setLoading(false);
            } catch (err: any) {
                if (err.name === "AbortError") {
                    console.log("Fetch aborted");
                    return;
                } else {
                    const errorMessage =
                        err instanceof Error ? err.message : "An unknown error occurred";
                    setError(errorMessage);
                    setLoading(false);
                }
            }
        };
        fetchUsers();
        return () => {
            abortController.abort();
        };
    }, []);

    return { users, loading, error };
}   