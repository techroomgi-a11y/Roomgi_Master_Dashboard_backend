import { useState, useMemo } from "react";
import {
  Search,
  ListFilter,
  Eye,
  Ban,
  UserX,
  RefreshCw,
} from "lucide-react";

import { Badge } from "../components/Badge";
import {
  useGetAllUsersQuery,
  useCreateUserMutation,
  useBlockUserMutation,
  useDeleteUserMutation,
} from "../../redux/api/superAdminApi";

export function Users() {
  const [selectedTab, setSelectedTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [createForm, setCreateForm] = useState({
    name: "",
    email: "",
    phone: "",
    role: "tenant",
    status: "active",
    assignedProperty: "",
  });
  const [showFilters, setShowFilters] = useState(false);
  const [filterStatus, setFilterStatus] = useState("");
  const [filterRole, setFilterRole] = useState("");
  const [filterProperty, setFilterProperty] = useState("");
  const [filterJoinedWithin, setFilterJoinedWithin] = useState(""); // days: "", "30", "90", "365"
  const [selectedUser, setSelectedUser] = useState(null);

  const { data, isLoading, error, refetch } = useGetAllUsersQuery();
  const [createUser, { isLoading: isCreating }] = useCreateUserMutation();
  const [blockUser, { isLoading: isBlocking }] = useBlockUserMutation();
  const [deleteUser, { isLoading: isDeleting }] = useDeleteUserMutation();
  const users = data?.users || [];

  const filteredUsers = useMemo(() => {
    const now = new Date();

    return users.filter((user) => {
      const matchesTab =
        selectedTab === "all"
          ? true
          : selectedTab === "blocked"
          ? user.status === "blocked"
          : user.role === selectedTab;

      const matchesSearch =
        searchQuery === "" ||
        user.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email?.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus =
        !filterStatus || user.status === filterStatus.toLowerCase();

      const matchesRole = !filterRole || user.role === filterRole;

      const matchesProperty =
        !filterProperty ||
        user.assignedProperty
          ?.toLowerCase()
          .includes(filterProperty.toLowerCase());

      let matchesJoined = true;
      if (filterJoinedWithin) {
        const days = parseInt(filterJoinedWithin, 10);
        if (!Number.isNaN(days) && user.joinDate) {
          const joinedDate = new Date(user.joinDate);
          const diffMs = now - joinedDate;
          const diffDays = diffMs / (1000 * 60 * 60 * 24);
          matchesJoined = diffDays <= days;
        }
      }

      return (
        matchesTab &&
        matchesSearch &&
        matchesStatus &&
        matchesRole &&
        matchesProperty &&
        matchesJoined
      );
    });
  }, [
    users,
    selectedTab,
    searchQuery,
    filterStatus,
    filterRole,
    filterProperty,
    filterJoinedWithin,
  ]);

  const handleCreateSubmit = async (e) => {
    e.preventDefault();
    if (!createForm.name.trim() || !createForm.email.trim()) {
      alert("Name and email are required");
      return;
    }
    try {
      await createUser(createForm).unwrap();
      setShowCreateForm(false);
      setCreateForm({
        name: "",
        email: "",
        phone: "",
        role: "tenant",
        status: "active",
        assignedProperty: "",
      });
      refetch();
    } catch (err) {
      console.error("Failed to create user", err);
      alert(err?.data?.message || "Failed to create user");
    }
  };

  const handleBlockUser = async (user) => {
    if (!user?._id) return;
    const confirmBlock = window.confirm(
      `Block user "${user.name || user.email}"?`
    );
    if (!confirmBlock) return;

    try {
      await blockUser(user._id).unwrap();
      if (selectedUser?._id === user._id) {
        setSelectedUser((prev) =>
          prev ? { ...prev, status: "blocked" } : prev
        );
      }
      refetch();
    } catch (err) {
      console.error("Failed to block user", err);
      alert(err?.data?.message || "Failed to block user");
    }
  };

  const handleDeleteUser = async (user) => {
    if (!user?._id) return;
    const confirmDelete = window.confirm(
      `Permanently delete user "${user.name || user.email}"?`
    );
    if (!confirmDelete) return;

    try {
      await deleteUser(user._id).unwrap();
      if (selectedUser?._id === user._id) {
        setSelectedUser(null);
      }
      refetch();
    } catch (err) {
      console.error("Failed to delete user", err);
      alert(err?.data?.message || "Failed to delete user");
    }
  };

  const getStatusVariant = (status) => {
    switch (status) {
      case "active":
        return "success";
      case "suspended":
        return "warning";
      case "blocked":
        return "error";
      default:
        return "default";
    }
  };

  const getRoleVariant = (role) => {
    switch (role) {
      case "tenant":
        return "info";
      case "owner":
        return "purple";
      case "manager":
        return "warning";
      default:
        return "default";
    }
  };

  /* ⏳ Skeleton Loader */
  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="h-12 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse"
          />
        ))}
      </div>
    );
  }

  /* ❌ Error */
  if (error) {
    return (
      <div className="p-6 text-red-600 space-y-3">
        <p>Failed to load users</p>
        <button
          onClick={refetch}
          className="px-4 py-2 bg-red-600 text-white rounded-lg"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-4 sm:p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
            Users Management
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage all users across the Roomgi platform
          </p>
        </div>
        <button
          onClick={() => setShowCreateForm((prev) => !prev)}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
        >
          {showCreateForm ? "Close" : "Add New User"}
        </button>
      </div>

      {/* Create User Form */}
      {showCreateForm && (
        <form
          onSubmit={handleCreateSubmit}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4 space-y-4"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Name</label>
              <input
                type="text"
                value={createForm.name}
                onChange={(e) =>
                  setCreateForm((f) => ({ ...f, name: e.target.value }))
                }
                className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 dark:text-white"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input
                type="email"
                value={createForm.email}
                onChange={(e) =>
                  setCreateForm((f) => ({ ...f, email: e.target.value }))
                }
                className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 dark:text-white"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Phone</label>
              <input
                type="text"
                value={createForm.phone}
                onChange={(e) =>
                  setCreateForm((f) => ({ ...f, phone: e.target.value }))
                }
                className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Role</label>
              <select
                value={createForm.role}
                onChange={(e) =>
                  setCreateForm((f) => ({ ...f, role: e.target.value }))
                }
                className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 dark:text-white"
              >
                <option value="tenant">Tenant</option>
                <option value="owner">Owner</option>
                <option value="manager">Manager</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Status</label>
              <select
                value={createForm.status}
                onChange={(e) =>
                  setCreateForm((f) => ({ ...f, status: e.target.value }))
                }
                className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 dark:text-white"
              >
                <option value="active">Active</option>
                <option value="suspended">Suspended</option>
                <option value="blocked">Blocked</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                Assigned Property
              </label>
              <input
                type="text"
                value={createForm.assignedProperty}
                onChange={(e) =>
                  setCreateForm((f) => ({
                    ...f,
                    assignedProperty: e.target.value,
                  }))
                }
                className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 dark:text-white"
              />
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setShowCreateForm(false)}
              className="px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isCreating}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white rounded-lg"
            >
              {isCreating ? "Creating..." : "Create User"}
            </button>
          </div>
        </form>
      )}

      {/* Tabs */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-x-auto">
        <div className="flex border-b border-gray-200 dark:border-gray-700 min-w-max">
          {[
            { id: "all", label: "All Users" },
            { id: "tenant", label: "Tenants" },
            { id: "owner", label: "Property Owners" },
            { id: "manager", label: "Branch Managers" },
            { id: "blocked", label: "Blocked Users" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedTab(tab.id)}
              className={`px-6 py-3 text-sm font-medium transition-colors ${
                selectedTab === tab.id
                  ? "text-blue-600 dark:text-blue-400 border-b-2 border-blue-600"
                  : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="p-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 dark:text-white"
            />
          </div>

          <button
            onClick={() => setShowFilters((prev) => !prev)}
            className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-900 flex items-center gap-2"
          >
            <ListFilter size={18} />
            Filters
          </button>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="px-4 pb-4 flex flex-wrap gap-4">
            <div>
              <label className="block text-xs font-medium mb-1">
                Status Filter
              </label>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 dark:text-white text-sm"
              >
                <option value="">All</option>
                <option value="active">Active</option>
                <option value="suspended">Suspended</option>
                <option value="blocked">Blocked</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">
                Role Filter
              </label>
              <select
                value={filterRole}
                onChange={(e) => setFilterRole(e.target.value)}
                className="px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 dark:text-white text-sm"
              >
                <option value="">All</option>
                <option value="tenant">Tenant</option>
                <option value="owner">Owner</option>
                <option value="manager">Manager</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">
                Property (contains)
              </label>
              <input
                type="text"
                value={filterProperty}
                onChange={(e) => setFilterProperty(e.target.value)}
                placeholder="e.g. PG, Residency..."
                className="px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 dark:text-white text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">
                Joined Within
              </label>
              <select
                value={filterJoinedWithin}
                onChange={(e) => setFilterJoinedWithin(e.target.value)}
                className="px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 dark:text-white text-sm"
              >
                <option value="">Any time</option>
                <option value="30">Last 30 days</option>
                <option value="90">Last 90 days</option>
                <option value="365">Last 12 months</option>
              </select>
            </div>
          </div>
        )}

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 dark:bg-gray-900">
              <tr>
                {[
                  "User ID",
                  "Name",
                  "Role",
                  "Contact",
                  "Assigned Property",
                  "Status",
                  "Join Date",
                  "Actions",
                ].map((h) => (
                  <th
                    key={h}
                    className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredUsers.length === 0 && (
                <tr>
                  <td
                    colSpan={8}
                    className="p-6 text-center text-gray-500"
                  >
                    No users found
                  </td>
                </tr>
              )}

              {filteredUsers.map((user) => (
                <tr
                  key={user._id}
                  onClick={() => setSelectedUser(user)}
                  className="hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors cursor-pointer"
                >
                  <td className="px-4 py-3 font-medium">
                    {user._id}
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-medium">
                      {user.name}
                    </div>
                    <div className="text-xs text-gray-500">
                      {user.email}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant={getRoleVariant(user.role)}>
                      {user.role}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    {user.phone || "-"}
                  </td>
                  <td className="px-4 py-3">
                    {user.assignedProperty || "-"}
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant={getStatusVariant(user.status)}>
                      {user.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    {user.joinDate}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-3 text-gray-500">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedUser(user);
                        }}
                        className="hover:text-blue-600"
                        title="View details"
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleBlockUser(user);
                        }}
                        className="hover:text-red-600 disabled:opacity-60"
                        disabled={isBlocking}
                        title="Block user"
                      >
                        <Ban size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteUser(user);
                        }}
                        className="hover:text-red-600 disabled:opacity-60"
                        disabled={isDeleting}
                        title="Remove user"
                      >
                        <UserX size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          refetch();
                        }}
                        className="hover:text-green-600"
                        title="Refresh"
                      >
                        <RefreshCw size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {/* User Details Modal */}
      {selectedUser && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-black/50"
          onClick={() => setSelectedUser(null)}
        >
          <div
            className="bg-white dark:bg-gray-900 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-6 w-full max-w-lg space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                User Details
              </h2>
              <button
                onClick={() => setSelectedUser(null)}
                className="text-gray-500 hover:text-gray-800 dark:hover:text-gray-200 text-xl leading-none"
                aria-label="Close"
              >
                ×
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
              <div>
                <div className="font-medium">Name</div>
                <div>{selectedUser.name}</div>
              </div>
              <div>
                <div className="font-medium">Email</div>
                <div>{selectedUser.email}</div>
              </div>
              <div>
                <div className="font-medium">Phone</div>
                <div>{selectedUser.phone || "-"}</div>
              </div>
              <div>
                <div className="font-medium">Role</div>
                <div>{selectedUser.role}</div>
              </div>
              <div>
                <div className="font-medium">Status</div>
                <div>{selectedUser.status}</div>
              </div>
              <div>
                <div className="font-medium">Assigned Property</div>
                <div>{selectedUser.assignedProperty || "-"}</div>
              </div>
              <div>
                <div className="font-medium">Join Date</div>
                <div>
                  {selectedUser.joinDate
                    ? new Date(selectedUser.joinDate).toLocaleDateString()
                    : "-"}
                </div>
              </div>
              <div>
                <div className="font-medium">ID</div>
                <div className="text-xs text-gray-500">{selectedUser._id}</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
