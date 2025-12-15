import { useState } from "react";
import {
  Plus,
  Search,
  Filter,
  Edit,
  Eye,
  FileText,
  Building,
  Mail,
  Phone,
  Calendar,
  CheckCircle,
  XCircle,
  MoreVertical,
  Users
} from "lucide-react";

interface TenantMasterProps {
  language: string;
}

export function TenantMaster({ language }: TenantMasterProps) {
  const [selectedTenant, setSelectedTenant] = useState<
    string | null
  >(null);
  const [filterStatus, setFilterStatus] = useState("active");

  const tenants = [
    {
      id: "TNT-001",
      legalName: "ABC Corporation Limited",
      tradeName: "ABC Corp",
      status: "Active",
      units: ["12-08", "12-09"],
      property: "Tower A",
      leaseStart: "2024-01-01",
      leaseEnd: "2024-12-31",
      contactPerson: "John Doe",
      email: "john.doe@abccorp.com",
      phone: "+852 1234 5678",
      industry: "Technology",
      employeeCount: 50,
      documents: ["Tenancy Agreement", "BR Copy", "ID Copy"],
      billingStatus: "Current",
      outstandingBalance: 0,
    },
    {
      id: "TNT-002",
      legalName: "XYZ Limited",
      tradeName: "XYZ Ltd",
      status: "Active",
      units: ["10-15"],
      property: "Tower A",
      leaseStart: "2023-06-01",
      leaseEnd: "2025-05-31",
      contactPerson: "Jane Smith",
      email: "jane.smith@xyzltd.com",
      phone: "+852 2345 6789",
      industry: "Finance",
      employeeCount: 35,
      documents: ["Tenancy Agreement", "BR Copy", "License"],
      billingStatus: "Outstanding",
      outstandingBalance: 12450,
    },
    {
      id: "TNT-003",
      legalName: "DEF Incorporated",
      tradeName: "DEF Inc",
      status: "Active",
      units: ["08-20"],
      property: "Tower B",
      leaseStart: "2024-03-01",
      leaseEnd: "2026-02-28",
      contactPerson: "Mike Johnson",
      email: "mike.j@definc.com",
      phone: "+852 3456 7890",
      industry: "Consulting",
      employeeCount: 20,
      documents: ["Tenancy Agreement", "BR Copy"],
      billingStatus: "Current",
      outstandingBalance: 0,
    },
    {
      id: "TNT-004",
      legalName: "GHI Company Limited",
      tradeName: "GHI Co",
      status: "Notice",
      units: ["15-12"],
      property: "Tower A",
      leaseStart: "2023-01-01",
      leaseEnd: "2024-12-31",
      contactPerson: "Sarah Lee",
      email: "sarah@ghico.com",
      phone: "+852 4567 8901",
      industry: "Marketing",
      employeeCount: 15,
      documents: ["Tenancy Agreement", "Notice Letter"],
      billingStatus: "Current",
      outstandingBalance: 0,
      noticeDate: "2024-10-31",
    },
  ];

  const filteredTenants = tenants.filter(
    (tenant) =>
      filterStatus === "all" ||
      tenant.status.toLowerCase() === filterStatus,
  );

  const selectedTenantData = tenants.find(
    (t) => t.id === selectedTenant,
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-gray-900 mb-1">Tenant Master</h1>
          <p className="text-gray-600">
            Manage tenant profiles and relationships
          </p>
        </div>
        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
          <Plus className="w-5 h-5" />
          New Tenant
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <div className="flex flex-wrap gap-4">
          <div className="flex-1 min-w-[200px]">
            <div className="relative">
              <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search tenants..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="notice">Notice Period</option>
            <option value="moved-out">Moved Out</option>
          </select>
          <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
            <option value="all">All Properties</option>
            <option value="tower-a">Tower A</option>
            <option value="tower-b">Tower B</option>
            <option value="tower-c">Tower C</option>
          </select>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Tenant List */}
        <div className="lg:col-span-1 space-y-4">
          {filteredTenants.map((tenant) => (
            <div
              key={tenant.id}
              onClick={() => setSelectedTenant(tenant.id)}
              className={`bg-white rounded-xl border-2 p-4 cursor-pointer transition-all ${
                selectedTenant === tenant.id
                  ? "border-blue-500 shadow-md"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm text-blue-600">
                      {tenant.id}
                    </span>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full ${
                        tenant.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : tenant.status === "Notice"
                            ? "bg-orange-100 text-orange-700"
                            : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {tenant.status}
                    </span>
                  </div>
                  <div className="text-sm text-gray-900 mb-1">
                    {tenant.tradeName}
                  </div>
                  <div className="text-xs text-gray-600">
                    {tenant.legalName}
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>
                  {tenant.property} • Unit{" "}
                  {tenant.units.join(", ")}
                </span>
                {tenant.billingStatus === "Outstanding" && (
                  <span className="text-orange-600">
                    Outstanding
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Tenant Details */}
        <div className="lg:col-span-2">
          {selectedTenantData ? (
            <div className="bg-white rounded-xl border border-gray-200">
              {/* Header */}
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-lg text-blue-600">
                        {selectedTenantData.id}
                      </span>
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${
                          selectedTenantData.status === "Active"
                            ? "bg-green-100 text-green-700"
                            : selectedTenantData.status ===
                                "Notice"
                              ? "bg-orange-100 text-orange-700"
                              : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {selectedTenantData.status}
                      </span>
                      {selectedTenantData.billingStatus ===
                        "Outstanding" && (
                        <span className="text-xs px-2 py-1 rounded-full bg-red-100 text-red-700">
                          Outstanding Balance
                        </span>
                      )}
                    </div>
                    <h2 className="text-gray-900 mb-1">
                      {selectedTenantData.tradeName}
                    </h2>
                    <div className="text-sm text-gray-600">
                      {selectedTenantData.legalName}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-2 hover:bg-gray-100 rounded-lg">
                      <Edit className="w-5 h-5 text-gray-600" />
                    </button>
                    <button className="p-2 hover:bg-gray-100 rounded-lg">
                      <MoreVertical className="w-5 h-5 text-gray-600" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Basic Information */}
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-gray-900 mb-4">
                  Basic Information
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <div className="text-sm text-gray-600 mb-1">
                      Industry
                    </div>
                    <div className="text-sm text-gray-900">
                      {selectedTenantData.industry}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">
                      Employee Count
                    </div>
                    <div className="text-sm text-gray-900">
                      {selectedTenantData.employeeCount}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">
                      Property
                    </div>
                    <div className="text-sm text-gray-900 flex items-center gap-2">
                      <Building className="w-4 h-4" />
                      {selectedTenantData.property}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">
                      Units
                    </div>
                    <div className="flex gap-2">
                      {selectedTenantData.units.map((unit) => (
                        <span
                          key={unit}
                          className="text-sm bg-gray-100 text-gray-900 px-2 py-1 rounded"
                        >
                          {unit}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Lease Information */}
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-gray-900 mb-4">
                  Lease Information
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <div className="text-sm text-gray-600 mb-1">
                      Lease Start
                    </div>
                    <div className="text-sm text-gray-900 flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      {selectedTenantData.leaseStart}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">
                      Lease End
                    </div>
                    <div className="text-sm text-gray-900 flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      {selectedTenantData.leaseEnd}
                    </div>
                  </div>
                  {selectedTenantData.noticeDate && (
                    <div className="md:col-span-2">
                      <div className="text-sm text-orange-600 mb-1">
                        Notice Date
                      </div>
                      <div className="text-sm text-orange-900">
                        {selectedTenantData.noticeDate}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Contact Information */}
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-gray-900 mb-4">
                  Contact Information
                </h3>
                <div className="space-y-4">
                  <div>
                    <div className="text-sm text-gray-600 mb-1">
                      Contact Person
                    </div>
                    <div className="text-sm text-gray-900 flex items-center gap-2">
                      <Eye className="w-4 h-4" />
                      {selectedTenantData.contactPerson}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">
                      Email
                    </div>
                    <div className="text-sm text-gray-900 flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      {selectedTenantData.email}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-1">
                      Phone
                    </div>
                    <div className="text-sm text-gray-900 flex items-center gap-2">
                      <Phone className="w-4 h-4" />
                      {selectedTenantData.phone}
                    </div>
                  </div>
                </div>
              </div>

              {/* Documents */}
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-gray-900 mb-4">
                  Documents
                </h3>
                <div className="space-y-2">
                  {selectedTenantData.documents.map(
                    (doc, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <FileText className="w-5 h-5 text-blue-600" />
                          <span className="text-sm text-gray-900">
                            {doc}
                          </span>
                        </div>
                        <button className="text-sm text-blue-600 hover:text-blue-700">
                          View
                        </button>
                      </div>
                    ),
                  )}
                </div>
              </div>

              {/* Billing Status */}
              <div className="p-6">
                <h3 className="text-gray-900 mb-4">
                  Billing Status
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="text-sm text-gray-600 mb-1">
                      Status
                    </div>
                    <div className="flex items-center gap-2">
                      {selectedTenantData.billingStatus ===
                      "Current" ? (
                        <>
                          <CheckCircle className="w-5 h-5 text-green-600" />
                          <span className="text-sm text-green-900">
                            Current
                          </span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-5 h-5 text-red-600" />
                          <span className="text-sm text-red-900">
                            Outstanding
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="text-sm text-gray-600 mb-1">
                      Outstanding Balance
                    </div>
                    <div
                      className={`text-lg ${
                        selectedTenantData.outstandingBalance >
                        0
                          ? "text-red-900"
                          : "text-green-900"
                      }`}
                    >
                      $
                      {selectedTenantData.outstandingBalance.toLocaleString()}
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="p-6 border-t border-gray-200 flex gap-3">
                <button className="flex-1 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  View Full History
                </button>
                <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  Edit Profile
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
              <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-gray-900 mb-2">
                Select a Tenant
              </h3>
              <p className="text-gray-600">
                Choose a tenant from the list to view details
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}