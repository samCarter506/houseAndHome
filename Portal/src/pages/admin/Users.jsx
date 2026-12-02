import { useEffect, useMemo, useState } from "react";

import {
    Box,
    Button,
    Chip,
    MenuItem,
    Paper,
    Stack,
    TextField,
    Typography,
    IconButton
} from "@mui/material";

import { DataGrid } from "@mui/x-data-grid";

import AddIcon from "@mui/icons-material/Add";
import DownloadIcon from "@mui/icons-material/Download";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";

import * as UserApi from "../../Services/UsersApi";

import UserDialog from "../../Components/Admin/Users/UserDialog";
import ViewUserDialog from "../../Components/Admin/Users/ViewUserDialog";
import DeleteUserDialog from "../../Components/Admin/Users/DeleteUserDialog";

export default function Users() {

    const [users, setUsers] = useState([]);

    const [search, setSearch] = useState("");
    const [role, setRole] = useState("All");

    const [selectedUser, setSelectedUser] = useState(null);

    const [openUserDialog, setOpenUserDialog] = useState(false);
    const [openViewDialog, setOpenViewDialog] = useState(false);
    const [openDeleteDialog, setOpenDeleteDialog] = useState(false);

    useEffect(() => {
        LoadUsers();
    }, []);

    async function LoadUsers() {

        try {

            const data = await UserApi.GetUsers();

            console.log("GetUsers response:", data);

            const userList =
                Array.isArray(data)
                    ? data
                    : data?.users ??
                      data?.data ??
                      [];

            setUsers(
                Array.isArray(userList)
                    ? userList
                    : []
            );

        } catch (err) {

            console.error("Failed to load users:", err);

            setUsers([]);

        }

    }

    const filteredRows = useMemo(() => {

        if (!Array.isArray(users)) {
            return [];
        }

        return users.filter(user => {

            const fullName =
                `${user.FirstName ?? ""} ${user.LastName ?? ""}`;

            const searchValue =
                search.toLowerCase();

            const matchesSearch =

                fullName
                    .toLowerCase()
                    .includes(searchValue)

                ||

                (user.Email ?? "")
                    .toLowerCase()
                    .includes(searchValue);

            const matchesRole =

                role === "All"

                ||

                user.UserGroup?.some(
                    r => r.Role === role
                );

            return matchesSearch && matchesRole;

        });

    }, [users, search, role]);

    const columns = [

        {
            field: "fullName",
            headerName: "Full Name",
            flex: 1.3,

            valueGetter: (_, row) =>
                `${row.FirstName ?? ""} ${row.LastName ?? ""}`
        },

        {
            field: "Email",
            headerName: "Email",
            flex: 1.5
        },

        {
            field: "Role",
            headerName: "Role",
            width: 180,

            renderCell: ({ row }) => (

                <Chip
                    label={
                        row.Role
                    }
                    color="primary"
                    size="small"
                />

            )

        },

        {
            field: "Active",
            headerName: "Status",
            width: 130,

            renderCell: ({ row }) => (

                <Chip
                    label={
                        row.Active
                            ? "Active"
                            : "Inactive"
                    }
                    color={
                        row.Active
                            ? "success"
                            : "default"
                    }
                    size="small"
                />

            )

        },

        {
            field: "createdAt",
            headerName: "Created",
            width: 150,
            renderCell: ({ row }) => (

                row.CreateDate

            )
            

        },

        {
            field: "actions",
            headerName: "Actions",
            width: 170,
            sortable: false,

            renderCell: ({ row }) => (

                <Stack
                    direction="row"
                >

                    <IconButton
                        color="primary"
                        onClick={() => {

                            setSelectedUser(row);
                            setOpenViewDialog(true);

                        }}
                    >
                        <VisibilityIcon />
                    </IconButton>

                    <IconButton
                        color="warning"
                        onClick={() => {

                            setSelectedUser(row);
                            setOpenUserDialog(true);

                        }}
                    >
                        <EditIcon />
                    </IconButton>

                    <IconButton
                        color="error"
                        onClick={() => {

                            setSelectedUser(row);
                            setOpenDeleteDialog(true);

                        }}
                    >
                        <DeleteIcon />
                    </IconButton>

                </Stack>

            )

        }

    ];

    return (

        <Box>

            <Typography
                variant="h4"
                fontWeight={700}
                mb={1}
            >
                Users
            </Typography>

            <Typography
                color="text.secondary"
                mb={4}
            >
                Manage administrators and clients.
            </Typography>

            <Paper
                elevation={0}
                sx={{
                    p: 3,
                    mb: 3
                }}
            >

                <Stack
                    direction={{
                        xs: "column",
                        md: "row"
                    }}
                    spacing={2}
                    sx={{
                        justifyContent: "space-between"
                    }}
                >

                    <Stack
                        direction={{
                            xs: "column",
                            sm: "row"
                        }}
                        spacing={2}
                        sx={{
                            flex: 1
                        }}
                    >

                        <TextField
                            label="Search Users"
                            value={search}
                            onChange={(e) =>
                                setSearch(e.target.value)
                            }
                            sx={{
                                minWidth: 280
                            }}
                        />

                        <TextField
                            select
                            label="Role"
                            value={role}
                            onChange={(e) =>
                                setRole(e.target.value)
                            }
                            sx={{
                                width: 180
                            }}
                        >

                            <MenuItem value="All">
                                All
                            </MenuItem>

                            <MenuItem value="Admin">
                                Admin
                            </MenuItem>

                            <MenuItem value="Client">
                                Client
                            </MenuItem>

                        </TextField>

                    </Stack>

                    <Stack
                        direction="row"
                        spacing={2}
                    >

                        <Button
                            variant="outlined"
                            startIcon={<DownloadIcon />}
                        >
                            Export
                        </Button>

                        <Button
                            variant="contained"
                            startIcon={<AddIcon />}
                            onClick={() => {

                                setSelectedUser(null);
                                setOpenUserDialog(true);

                            }}
                        >
                            Add User
                        </Button>

                    </Stack>

                </Stack>

            </Paper>

            <Paper
                elevation={0}
                sx={{
                    
                    overflow: "hidden"
                }}
            >

                <DataGrid
                    rows={filteredRows}
                    columns={columns}
                    getRowId={(row) => row._id}
                    autoHeight
                    disableRowSelectionOnClick
                    pageSizeOptions={[5, 10, 25]}
                    initialState={{
                        pagination: {
                            paginationModel: {
                                pageSize: 5,
                                page: 0
                            }
                        }
                    }}
                />

            </Paper>

            <UserDialog
                open={openUserDialog}
                user={selectedUser}
                onClose={() =>
                    setOpenUserDialog(false)
                }
                onSaved={() => {

                    setOpenUserDialog(false);
                    LoadUsers();

                }}
            />

            <ViewUserDialog
                open={openViewDialog}
                user={selectedUser}
                onClose={() =>
                    setOpenViewDialog(false)
                }
            />

            <DeleteUserDialog
                open={openDeleteDialog}
                user={selectedUser}
                onClose={() =>
                    setOpenDeleteDialog(false)
                }
                onDeleted={() => {

                    setOpenDeleteDialog(false);
                    LoadUsers();

                }}
            />

        </Box>

    );
}
