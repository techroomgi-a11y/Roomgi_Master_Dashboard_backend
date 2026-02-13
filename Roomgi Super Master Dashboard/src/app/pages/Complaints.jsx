import { useState } from "react";
import { Badge } from "../components/Badge";
import { AlertCircle, CircleCheck, Clock, X } from "lucide-react";
import { StatCard } from "../components/StatCard";
import { useGetComplaintsQuery } from "../../redux/api/superAdminApi";

// Helper
const formatNumber = (num) => new Intl.NumberFormat("en-IN").format(num || 0);

export function Complaints() {
  const { data, isLoading, error, refetch } = useGetComplaintsQuery();
  const [selectedComplaint, setSelectedComplaint] = useState(null);

  const complaints = data?.complaints || [];

  const openCount = complaints.filter((c) => c.status === "open").length;
  const inProgressCount = complaints.filter(
    (c) => c.status === "in-progress"
  ).length;
  const resolvedCount = complaints.filter((c) => c.status === "resolved").length;
  const closedCount = complaints.filter((c) => c.status === "closed").length;

  const getPriorityVariant = (priority) => {
    switch (priority) {
      case "critical":
        return "error";
      case "high":
        return "warning";
      case "medium":
        return "info";
      default:
        return "default";
    }
  };

  const getStatusVariant = (status) => {
    switch (status) {
      case "resolved":
        return "success";
      case "in-progress":
        return "info";
      case "open":
        return "warning";
      default:
        return "default";
    }
  };

  /* ⏳ Loading skeleton */
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="h-28 rounded-xl bg-gray-200 dark:bg-gray-700 animate-pulse"
          />
        ))}
      </div>
    );
  }

  /* ❌ Error */
  if (error) {
    return (
      <div className="p-6 text-red-600 space-y-3">
        <p>Failed to load complaints</p>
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
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
          Complaints & Support
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Track and resolve customer complaints
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        <StatCard
          title="Open"
          value={formatNumber(openCount)}
          icon={AlertCircle}
        />
        <StatCard
          title="In Progress"
          value={formatNumber(inProgressCount)}
          icon={Clock}
        />
        <StatCard
          title="Resolved"
          value={formatNumber(resolvedCount)}
          icon={CircleCheck}
        />
        <StatCard
          title="Closed"
          value={formatNumber(closedCount)}
          icon={X}
        />
      </div>

      {/* Complaints List */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="p-4 sm:p-6 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            All Complaints
          </h3>
        </div>

        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {complaints.length === 0 && (
            <div className="p-6 text-gray-500 text-center">
              No complaints found
            </div>
          )}

          {complaints.map((complaint) => (
            <div
              key={complaint._id}
              className="p-4 sm:p-6 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors"
            >
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <h4 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">
                      {complaint.title}
                    </h4>

                    <Badge variant={getPriorityVariant(complaint.priority)}>
                      {complaint.priority}
                    </Badge>

                    <Badge variant={getStatusVariant(complaint.status)}>
                      {complaint.status}
                    </Badge>
                  </div>

                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                    {complaint.description}
                  </p>

                  <div className="flex flex-wrap gap-4 text-sm text-gray-500 dark:text-gray-400">
                    <span>
                      <strong>User:</strong> {complaint.userId?.name}
                    </span>
                    <span>
                      <strong>Property:</strong> {complaint.propertyId?.name}
                    </span>
                    <span>
                      <strong>Created:</strong> {new Date(complaint.createdAt).toLocaleDateString()}
                    </span>
                    {complaint.assignedTo && (
                      <span>
                        <strong>Assigned to:</strong> {complaint.assignedTo}
                      </span>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => setSelectedComplaint(complaint)}
                  className="self-start px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Modal / Details View */}
      {selectedComplaint && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl max-w-2xl w-full overflow-hidden border border-gray-200 dark:border-gray-700">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center bg-gray-50 dark:bg-gray-900/50">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                Complaint Details
              </h3>
              <button
                onClick={() => setSelectedComplaint(null)}
                className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full transition-colors"
              >
                <X className="w-6 h-6 text-gray-500" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6">
              {/* Title & Status */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {selectedComplaint.title}
                  </h4>
                  <p className="text-sm text-gray-500 mt-1">
                    ID: {selectedComplaint._id}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Badge
                    variant={getPriorityVariant(selectedComplaint.priority)}
                    className="text-sm px-3 py-1"
                  >
                    {selectedComplaint.priority}
                  </Badge>
                  <Badge
                    variant={getStatusVariant(selectedComplaint.status)}
                    className="text-sm px-3 py-1"
                  >
                    {selectedComplaint.status}
                  </Badge>
                </div>
              </div>

              {/* Description */}
              <div className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-lg border border-gray-100 dark:border-gray-700">
                <h5 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Description
                </h5>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {selectedComplaint.description}
                </p>
              </div>

              {/* Meta Info Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="p-3 rounded-lg border border-gray-100 dark:border-gray-700">
                  <span className="block text-gray-500 text-xs uppercase tracking-wider font-semibold mb-1">
                    Reported By
                  </span>
                  <div className="font-medium text-gray-900 dark:text-white">
                    {selectedComplaint.userId?.name}
                  </div>
                  <div className="text-gray-500 text-xs mt-0.5">
                     User ID: {selectedComplaint.userId?._id}
                  </div>
                </div>

                <div className="p-3 rounded-lg border border-gray-100 dark:border-gray-700">
                  <span className="block text-gray-500 text-xs uppercase tracking-wider font-semibold mb-1">
                    Property
                  </span>
                  <div className="font-medium text-gray-900 dark:text-white">
                    {selectedComplaint.propertyId?.name}
                  </div>
                </div>

                <div className="p-3 rounded-lg border border-gray-100 dark:border-gray-700">
                  <span className="block text-gray-500 text-xs uppercase tracking-wider font-semibold mb-1">
                    Date
                  </span>
                  <div className="font-medium text-gray-900 dark:text-white">
                    {new Date(selectedComplaint.createdAt).toLocaleString()}
                  </div>
                </div>

                <div className="p-3 rounded-lg border border-gray-100 dark:border-gray-700">
                  <span className="block text-gray-500 text-xs uppercase tracking-wider font-semibold mb-1">
                    Assigned To
                  </span>
                  <div className="font-medium text-gray-900 dark:text-white">
                    {selectedComplaint.assignedTo || "Unassigned"}
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 flex justify-end">
              <button
                onClick={() => setSelectedComplaint(null)}
                className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors font-medium"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
