'use client';

import { useState } from 'react';
import { students, feeRecords } from '@/lib/mock-data';
import { DollarSign, Download, Mail, Eye, Search, Filter } from 'lucide-react';
import { generateFeeReceiptPDF, generateFeeReceiptEmailTemplate } from '@/lib/pdf-utils';

export default function FeesPage() {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'paid' | 'pending' | 'overdue'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedReceipt, setSelectedReceipt] = useState<typeof feeRecords[0] | null>(null);
  const [showEmailPreview, setShowEmailPreview] = useState(false);

  const filteredRecords = feeRecords.filter(record => {
    const student = students.find(s => s.id === record.studentId);
    const matchesFilter = selectedFilter === 'all' || record.status === selectedFilter;
    const matchesSearch = student?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         student?.rollNumber.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const totalCollected = feeRecords.filter(f => f.status === 'paid').reduce((sum, f) => sum + f.amount, 0);
  const totalPending = feeRecords.filter(f => f.status === 'pending').reduce((sum, f) => sum + f.amount, 0);
  const totalOverdue = feeRecords.filter(f => f.status === 'overdue').reduce((sum, f) => sum + f.amount, 0);

  const handleDownloadReceipt = (record: typeof feeRecords[0]) => {
    const student = students.find(s => s.id === record.studentId)!;
    const doc = generateFeeReceiptPDF({
      receiptNumber: record.receiptNumber || 'N/A',
      studentName: student.name,
      class: `${student.class}-${student.section}`,
      amount: record.amount,
      paymentDate: record.paidDate || new Date().toISOString().split('T')[0],
      paymentMethod: 'Online Payment',
      description: record.description,
    });
    doc.save(`receipt-${record.receiptNumber}.pdf`);
  };

  const handleViewEmailTemplate = (record: typeof feeRecords[0]) => {
    setSelectedReceipt(record);
    setShowEmailPreview(true);
  };

  const getEmailTemplate = (record: typeof feeRecords[0]) => {
    const student = students.find(s => s.id === record.studentId)!;
    return generateFeeReceiptEmailTemplate({
      receiptNumber: record.receiptNumber || 'N/A',
      studentName: student.name,
      class: `${student.class}-${student.section}`,
      amount: record.amount,
      paymentDate: record.paidDate || new Date().toISOString().split('T')[0],
      paymentMethod: 'Online Payment',
      description: record.description,
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Fee Management</h1>
        <p className="text-gray-600 mt-1">Manage fee collection and generate receipts</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Collected</p>
              <p className="text-3xl font-bold text-green-600 mt-2">${totalCollected.toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Pending Payment</p>
              <p className="text-3xl font-bold text-yellow-600 mt-2">${totalPending.toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Overdue Amount</p>
              <p className="text-3xl font-bold text-red-600 mt-2">${totalOverdue.toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by student name or roll number..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-gray-500" />
            <select
              value={selectedFilter}
              onChange={(e) => setSelectedFilter(e.target.value as any)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Status</option>
              <option value="paid">Paid</option>
              <option value="pending">Pending</option>
              <option value="overdue">Overdue</option>
            </select>
          </div>
        </div>
      </div>

      {/* Fee Records Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Student</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Due Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredRecords.map((record) => {
                const student = students.find(s => s.id === record.studentId)!;
                return (
                  <tr key={record.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-medium">
                          {student.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">{student.name}</p>
                          <p className="text-sm text-gray-500">{student.rollNumber}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">{record.description}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      ${record.amount.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {new Date(record.dueDate).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        record.status === 'paid' ? 'bg-green-100 text-green-800' :
                        record.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {record.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex gap-2">
                        {record.status === 'paid' && (
                          <>
                            <button
                              onClick={() => handleDownloadReceipt(record)}
                              className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                              title="Download Receipt"
                            >
                              <Download className="w-5 h-5" />
                            </button>
                            <button
                              onClick={() => handleViewEmailTemplate(record)}
                              className="p-2 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                              title="Email Template"
                            >
                              <Mail className="w-5 h-5" />
                            </button>
                          </>
                        )}
                        {record.status !== 'paid' && (
                          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
                            Mark as Paid
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Email Template Preview Modal */}
      {showEmailPreview && selectedReceipt && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setShowEmailPreview(false)}
        >
          <div
            className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Email Template Preview</h2>
                <p className="text-sm text-gray-600 mt-1">Copy this HTML for email sending</p>
              </div>
              <button
                onClick={() => setShowEmailPreview(false)}
                className="text-gray-400 hover:text-gray-600 text-2xl"
              >
                ×
              </button>
            </div>

            <div className="flex h-[calc(90vh-180px)]">
              {/* HTML Code */}
              <div className="w-1/2 border-r border-gray-200 overflow-y-auto">
                <div className="p-4 bg-gray-50 border-b border-gray-200">
                  <p className="text-sm font-medium text-gray-700">HTML Code</p>
                </div>
                <pre className="p-4 text-xs font-mono bg-gray-900 text-green-400 h-full overflow-auto">
                  {getEmailTemplate(selectedReceipt)}
                </pre>
              </div>

              {/* Preview */}
              <div className="w-1/2 overflow-y-auto bg-gray-100">
                <div className="p-4 bg-gray-50 border-b border-gray-200">
                  <p className="text-sm font-medium text-gray-700">Email Preview</p>
                </div>
                <div className="p-4">
                  <div
                    className="bg-white"
                    dangerouslySetInnerHTML={{ __html: getEmailTemplate(selectedReceipt) }}
                  />
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-gray-200 flex gap-3">
              <button
                onClick={() => {
                  navigator.clipboard.writeText(getEmailTemplate(selectedReceipt));
                  alert('Email template copied to clipboard!');
                }}
                className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Copy HTML to Clipboard
              </button>
              <button
                onClick={() => setShowEmailPreview(false)}
                className="flex-1 bg-gray-100 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-200 transition-colors"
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
