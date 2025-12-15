import { useState } from 'react';
import { 
  FileText,
  Download,
  Search,
  Folder,
  File,
  Calendar,
  Eye
} from 'lucide-react';

interface DocumentManagementProps {
  language: string;
}

export function DocumentManagement({ language }: DocumentManagementProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', name: 'All Documents', count: 24 },
    { id: 'lease', name: 'Lease Documents', count: 5 },
    { id: 'approvals', name: 'Approvals', count: 8 },
    { id: 'circulars', name: 'Circulars & Notices', count: 6 },
    { id: 'forms', name: 'Forms & Templates', count: 5 },
  ];

  const documents = [
    {
      id: 'DOC-001',
      name: 'Tenancy Agreement 2024',
      category: 'lease',
      type: 'PDF',
      size: '2.4 MB',
      date: '2024-01-01',
      description: 'Main tenancy agreement for Unit 12-08'
    },
    {
      id: 'DOC-002',
      name: 'Move-in Approval Letter',
      category: 'approvals',
      type: 'PDF',
      size: '856 KB',
      date: '2024-01-15',
      description: 'Approval for office renovation and move-in'
    },
    {
      id: 'DOC-003',
      name: 'Building Management Guidelines',
      category: 'circulars',
      type: 'PDF',
      size: '1.2 MB',
      date: '2024-01-01',
      description: 'General building rules and regulations'
    },
    {
      id: 'DOC-004',
      name: 'Holiday Operating Hours 2024',
      category: 'circulars',
      type: 'PDF',
      size: '345 KB',
      date: '2024-12-08',
      description: 'Building operating hours during holidays'
    },
    {
      id: 'DOC-005',
      name: 'Service Request Form',
      category: 'forms',
      type: 'PDF',
      size: '512 KB',
      date: '2024-01-01',
      description: 'Template for submitting service requests'
    },
    {
      id: 'DOC-006',
      name: 'Carpark Application Form',
      category: 'forms',
      type: 'PDF',
      size: '678 KB',
      date: '2024-01-01',
      description: 'Form for applying for parking space'
    },
    {
      id: 'DOC-007',
      name: 'AC Extended Hours Approval',
      category: 'approvals',
      type: 'PDF',
      size: '423 KB',
      date: '2024-12-05',
      description: 'Approval for extended AC hours on Dec 15'
    },
    {
      id: 'DOC-008',
      name: 'Building Maintenance Notice',
      category: 'circulars',
      type: 'PDF',
      size: '890 KB',
      date: '2024-12-10',
      description: 'Scheduled maintenance on Dec 25'
    },
  ];

  const filteredDocuments = documents.filter(doc => {
    const matchesCategory = selectedCategory === 'all' || doc.category === selectedCategory;
    const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         doc.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getFileIcon = (type: string) => {
    return <FileText className="w-5 h-5 text-red-600" />;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-gray-900 mb-1">Document Management</h1>
        <p className="text-gray-600">Access your lease documents, approvals, and building circulars</p>
      </div>

      {/* Search */}
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <div className="relative">
          <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search documents..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Sidebar - Categories */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <h2 className="text-gray-900 mb-4">Categories</h2>
            <div className="space-y-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-colors ${
                    selectedCategory === category.id
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Folder className="w-5 h-5" />
                    <span className="text-sm">{category.name}</span>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    selectedCategory === category.id
                      ? 'bg-blue-100 text-blue-600'
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {category.count}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mt-6">
            <h3 className="text-gray-900 mb-3 text-sm">Need Help?</h3>
            <div className="space-y-2 text-sm">
              <a href="#" className="block text-blue-600 hover:text-blue-700">
                → Document FAQs
              </a>
              <a href="#" className="block text-blue-600 hover:text-blue-700">
                → Contact Support
              </a>
              <a href="#" className="block text-blue-600 hover:text-blue-700">
                → Request Document
              </a>
            </div>
          </div>
        </div>

        {/* Main Content - Documents Grid */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-xl border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-gray-900">
                  {categories.find(c => c.id === selectedCategory)?.name || 'Documents'}
                </h2>
                <div className="text-sm text-gray-600">
                  {filteredDocuments.length} document{filteredDocuments.length !== 1 ? 's' : ''}
                </div>
              </div>
            </div>

            {filteredDocuments.length > 0 ? (
              <div className="divide-y divide-gray-200">
                {filteredDocuments.map((doc) => (
                  <div key={doc.id} className="p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center flex-shrink-0">
                        {getFileIcon(doc.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-gray-900 mb-1">{doc.name}</h3>
                        <p className="text-sm text-gray-600 mb-3">{doc.description}</p>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <File className="w-4 h-4" />
                            {doc.type}
                          </span>
                          <span>•</span>
                          <span>{doc.size}</span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {doc.date}
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-2 flex-shrink-0">
                        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Preview">
                          <Eye className="w-5 h-5 text-gray-600" />
                        </button>
                        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Download">
                          <Download className="w-5 h-5 text-gray-600" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-12 text-center">
                <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-gray-900 mb-2">No documents found</h3>
                <p className="text-gray-600">
                  {searchQuery
                    ? 'Try adjusting your search terms'
                    : 'No documents in this category yet'}
                </p>
              </div>
            )}
          </div>

          {/* Recent Downloads */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 mt-6">
            <h2 className="text-gray-900 mb-4">Recent Downloads</h2>
            <div className="space-y-3">
              {documents.slice(0, 3).map((doc) => (
                <div key={doc.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-red-50 rounded flex items-center justify-center">
                      <FileText className="w-4 h-4 text-red-600" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-900">{doc.name}</div>
                      <div className="text-xs text-gray-500">{doc.date}</div>
                    </div>
                  </div>
                  <button className="text-sm text-blue-600 hover:text-blue-700">
                    Download
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Document Request */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mt-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <FileText className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-gray-900 mb-1">Can't find a document?</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Request specific documents from the management team.
                </p>
                <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                  Request Document
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
