import React, { useEffect, useState } from "react";
import styles from "./Dashboard.module.css";

// Definição do tipo para os dados do usuário
interface User {
    id: number;
    name: string;
    email: string;
    role: string;
}

const Dashboard: React.FC = () => {
    const [users, setUsers] = useState<User[]>([]); // Tipagem do estado
    const [search, setSearch] = useState("");
    const [sortField, setSortField] = useState<keyof User | "">("");
    const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

    useEffect(() => {
        // Fetch da fake API
        fetch("http://localhost:3001/users")
            .then((response) => response.json())
            .then((data: User[]) => setUsers(data)) // Tipagem explícita dos dados recebidos
            .catch((error) => console.error("Erro ao buscar dados:", error));
    }, []);

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearch(e.target.value);
    };

    const handleSort = (field: keyof User) => {
        const order = sortField === field && sortOrder === "asc" ? "desc" : "asc";
        setSortField(field);
        setSortOrder(order);
    };

    const filteredUsers = users
        .filter((user) =>
            Object.values(user).some((value) =>
                value.toString().toLowerCase().includes(search.toLowerCase())
            )
        )
        .sort((a, b) => {
            if (!sortField) return 0;
            const aValue = a[sortField];
            const bValue = b[sortField];
            if (aValue < bValue) return sortOrder === "asc" ? -1 : 1;
            if (aValue > bValue) return sortOrder === "asc" ? 1 : -1;
            return 0;
        });

    return (
        <div className={styles.dashboardContainer}>
            <h1>Dashboard</h1>
            <input
                type="text"
                placeholder="Pesquisar..."
                value={search}
                onChange={handleSearch}
                style={{ marginBottom: "1rem", padding: "0.5rem", width: "100%" }}
            />
            <table className={styles.dashboardTable}>
                <thead>
                    <tr>
                        <th onClick={() => handleSort("id")}>ID</th>
                        <th onClick={() => handleSort("name")}>Nome</th>
                        <th onClick={() => handleSort("email")}>Email</th>
                        <th onClick={() => handleSort("role")}>Função</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredUsers.map((user) => (
                        <tr key={user.id}>
                            <td>{user.id}</td>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.role}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Dashboard;