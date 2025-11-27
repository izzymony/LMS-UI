import { useState } from 'react';
import { 
  CreditCard, 
  Download, 
  Mail, 
  CheckCircle, 
  Clock, 
  AlertCircle,
  Calendar,
  DollarSign,
  Printer
} from 'lucide-react';

interface FeeRecord {
  id: string;
  description: string;
  amount: number;
  dueDate: string;
  status: 'paid' | 'pending' | 'overdue';
  paidDate?: string;
  receiptNo?: string;
}

export function FeeManagement() {
  const [showReceiptModal, setShowReceiptModal] = useState(false);
  const [selectedReceipt, setSelectedReceipt] = useState<FeeRecord | null>(null);

  const feeRecords: FeeRecord[] = [
    {
      id: '1',
      description: 'Tuition Fee - November 2024',
      amount: 1500,
      dueDate: '2024-11-01',
      status: 'paid',
      paidDate: '2024-10-28',
      receiptNo: 'RCP-2024-001234',
    },
    {
      id: '2',
      description: 'Laboratory Fee - Semester 1',
      amount: 300,
      dueDate: '2024-11-10',
      status: 'paid',
      paidDate: '2024-11-08',
      receiptNo: 'RCP-2024-001235',
    },
    {
      id: '3',
      description: 'Library Fee - Annual',
      amount: 150,
      dueDate: '2024-11-15',
      status: 'paid',
      paidDate: '2024-11-12',
      receiptNo: 'RCP-2024-001236',
    },
    {
      id: '4',
      description: 'Sports Fee - Semester 1',
      amount: 200,
      dueDate: '2024-11-25',
      status: 'pending',
    },
    {
      id: '5',
      description: 'Tuition Fee - December 2024',
      amount: 1500,
      dueDate: '2024-12-01',
      status: 'pending',
    },
  ];

  const totalPaid = feeRecords.filter(f => f.status === 'paid').reduce((sum, f) => sum + f.amount, 0);
  const totalPending = feeRecords.filter(f => f.status === 'pending').reduce((sum, f) => sum + f.amount, 0);
  const totalOverdue = feeRecords.filter(f => f.status === 'overdue').reduce((sum, f) => sum + f.amount, 0);

  const handleViewReceipt = (record: FeeRecord) => {
    setSelectedReceipt(record);
    setShowReceiptModal(true);
  };

  const handleDownloadReceipt = () => {
    alert('Receipt PDF would be downloaded here');
  };

  const handleEmailReceipt = () => {
    alert('Receipt would be emailed here with the template');
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid':
        return CheckCircle;
      case 'pending':
        return Clock;
      case 'overdue':
        return AlertCircle;
      default:
        return Clock;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return 'bg-white text-green-700';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'overdue':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-6 px-4 md:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="text-gray-900 mb-1 text-2xl md:text-3xl font-bold">Fee Management</h2>
          <p className="text-gray-600 text-sm md:text-base">Track your fee payments and download receipts</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg shadow hover:from-green-700 hover:to-emerald-700 transition-all text-sm font-medium">
          <CreditCard className="w-4 h-4" />
          <span>Pay Fees</span>
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-start justify-between mb-3">
            <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <DollarSign className="w-5 h-5 text-gray-400" />
          </div>
          <h3 className="text-gray-600 text-sm font-medium mb-1">Total Paid</h3>
          <p className="text-gray-900 text-2xl font-bold">${totalPaid.toLocaleString()}</p>
          <p className="text-green-600 text-xs mt-2 font-medium">All payments completed</p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-start justify-between mb-3">
            <div className="w-12 h-12 rounded-lg bg-yellow-100 flex items-center justify-center">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
            <DollarSign className="w-5 h-5 text-gray-400" />
          </div>
          <h3 className="text-gray-600 text-sm font-medium mb-1">Pending Payment</h3>
          <p className="text-gray-900 text-2xl font-bold">${totalPending.toLocaleString()}</p>
          <p className="text-yellow-600 text-xs mt-2 font-medium">{feeRecords.filter(f => f.status === 'pending').length} payment(s) due</p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow sm:col-span-2 lg:col-span-1">
          <div className="flex items-start justify-between mb-3">
            <div className="w-12 h-12 rounded-lg bg-red-100 flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-red-600" />
            </div>
            <DollarSign className="w-5 h-5 text-gray-400" />
          </div>
          <h3 className="text-gray-600 text-sm font-medium mb-1">Overdue Amount</h3>
          <p className="text-gray-900 text-2xl font-bold">${totalOverdue.toLocaleString()}</p>
          <p className="text-red-600 text-xs mt-2 font-medium">{totalOverdue > 0 ? 'Payment required' : 'No overdue payments'}</p>
        </div>
      </div>

      {/* Fee Records - Desktop Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow hidden md:block">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-gray-900 text-lg font-semibold">Payment History</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-sm font-semibold text-gray-900">Description</th>
                <th className="px-6 py-3 text-center text-sm font-semibold text-gray-500">Amount</th>
                <th className="px-6 py-3 text-center text-sm font-semibold text-gray-500">Due Date</th>
                <th className="px-6 py-3 text-center text-sm font-semibold text-gray-500">Status</th>
                <th className="px-6 py-3 text-center text-sm font-semibold text-gray-500 hidden lg:table-cell">Receipt</th>
                <th className="px-6 py-3 text-center text-sm font-semibold text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {feeRecords.map((record) => {
                const StatusIcon = getStatusIcon(record.status);
                return (
                  <tr key={record.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-gray-900">{record.description}</td>
                    <td className="px-6 py-4 text-center font-semibold text-gray-900">
                      ${record.amount.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-center text-gray-600 text-sm">
                      {new Date(record.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium ${
                        record.status === 'paid' ? 'bg-green-100 text-green-700' :
                        record.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        <StatusIcon className="w-4 h-4" />
                        <span className="capitalize">{record.status}</span>
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center text-gray-600 text-sm hidden lg:table-cell">
                      {record.receiptNo || '-'}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {record.status === 'paid' ? (
                        <button
                          onClick={() => handleViewReceipt(record)}
                          className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                        >
                          View Receipt
                        </button>
                      ) : (
                        <button className="px-4 py-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg text-sm font-medium hover:from-green-700 hover:to-emerald-700 transition-all">
                          Pay Now
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Fee Records - Mobile Cards */}
      <div className="space-y-4 md:hidden">
        {feeRecords.map((record) => {
          const StatusIcon = getStatusIcon(record.status);
          return (
            <div key={record.id} className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start mb-3">
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900 text-sm mb-1">{record.description}</h4>
                  <p className="text-gray-600 text-xs">Due: {new Date(record.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                </div>
                <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium ${
                  record.status === 'paid' ? 'bg-green-100 text-green-700' :
                  record.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  <StatusIcon className="w-3.5 h-3.5" />
                  <span className="capitalize">{record.status}</span>
                </span>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                <div>
                  <p className="text-gray-600 text-xs mb-1">Amount</p>
                  <p className="text-gray-900 text-xl font-bold">${record.amount.toLocaleString()}</p>
                  {record.receiptNo && (
                    <p className="text-gray-500 text-xs mt-1">{record.receiptNo}</p>
                  )}
                </div>
                {record.status === 'paid' ? (
                  <button
                    onClick={() => handleViewReceipt(record)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                  >
                    View Receipt
                  </button>
                ) : (
                  <button className="px-4 py-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg text-sm font-medium hover:from-green-700 hover:to-emerald-700 transition-all">
                    Pay Now
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Receipt Modal */}
      {showReceiptModal && selectedReceipt && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
            {/* Receipt Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 p-4 sm:p-6 flex items-center justify-between z-10">
              <h3 className="text-gray-900 text-lg sm:text-xl font-bold">Payment Receipt</h3>
              <div className="flex gap-2">
                <button
                  onClick={handleDownloadReceipt}
                  className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                  title="Download PDF"
                >
                  <Download className="w-5 h-5" />
                </button>
                <button
                  onClick={handleEmailReceipt}
                  className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                  title="Email Receipt"
                >
                  <Mail className="w-5 h-5" />
                </button>
                <button
                  className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                  title="Print"
                >
                  <Printer className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setShowReceiptModal(false)}
                  className="p-2 text-gray-600 hover:bg-red-100 hover:text-red-600 rounded-lg transition-colors"
                  title="Close"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Receipt Content */}
            <div id="receipt-content" className="p-6 sm:p-8">
              {/* School Header */}
              <div className="text-center mb-8 pb-6 border-b-2 border-gray-200">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white text-xl font-bold">EP</span>
                </div>
                <h2 className="text-gray-900 text-2xl font-bold mb-2">EduPortal High School</h2>
                <p className="text-gray-600 text-sm">123 Education Street, Knowledge City, KC 12345</p>
                <p className="text-gray-600 text-sm">Phone: (555) 123-4567 | Email: info@eduportal.edu</p>
              </div>

              {/* Receipt Details */}
              <div className="mb-6">
                <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-6">
                  <div>
                    <p className="text-gray-600 text-sm mb-1 font-medium">Receipt No.</p>
                    <p className="text-gray-900 font-semibold">{selectedReceipt.receiptNo}</p>
                  </div>
                  <div className="sm:text-right">
                    <p className="text-gray-600 text-sm mb-1 font-medium">Payment Date</p>
                    <p className="text-gray-900 font-semibold">{selectedReceipt.paidDate ? new Date(selectedReceipt.paidDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : ''}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-6 p-4 sm:p-5 bg-gray-50 rounded-lg">
                  <div>
                    <p className="text-gray-600 text-sm mb-1 font-medium">Student Name</p>
                    <p className="text-gray-900 font-semibold">Alex Johnson</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm mb-1 font-medium">Roll Number</p>
                    <p className="text-gray-900 font-semibold">10A-015</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm mb-1 font-medium">Class</p>
                    <p className="text-gray-900 font-semibold">Grade 10 - Section A</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm mb-1 font-medium">Academic Year</p>
                    <p className="text-gray-900 font-semibold">2024-2025</p>
                  </div>
                </div>
              </div>

              {/* Payment Details */}
              <div className="border border-gray-200 rounded-lg overflow-hidden mb-6">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-gray-700 text-sm font-semibold">Description</th>
                      <th className="px-4 py-3 text-right text-gray-700 text-sm font-semibold">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t border-gray-200">
                      <td className="px-4 py-4 text-gray-900 font-medium">{selectedReceipt.description}</td>
                      <td className="px-4 py-4 text-right text-gray-900 font-semibold">${selectedReceipt.amount.toLocaleString()}.00</td>
                    </tr>
                    <tr className="border-t-2 border-gray-300 bg-gradient-to-r from-blue-50 to-cyan-50">
                      <td className="px-4 py-4 text-gray-900 font-bold">Total Amount Paid</td>
                      <td className="px-4 py-4 text-right text-blue-600 text-xl font-bold">${selectedReceipt.amount.toLocaleString()}.00</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Payment Method */}
              <div className="mb-8 p-4 sm:p-5 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <p className="text-green-900 font-bold text-lg">Payment Confirmed</p>
                </div>
                <p className="text-green-700 text-sm font-medium">Payment Method: Online Transfer</p>
                <p className="text-green-700 text-sm font-medium">Transaction ID: TXN-2024-789456</p>
              </div>

              {/* Footer */}
              <div className="text-center pt-6 border-t border-gray-200">
                <p className="text-gray-600 text-sm mb-2">Thank you for your payment!</p>
                <p className="text-gray-500 text-xs">
                  This is a computer-generated receipt and does not require a signature.
                </p>
                <p className="text-gray-500 text-xs mt-2">
                  For any queries, please contact the accounts department.
                </p>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 p-4 sm:p-6">
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleDownloadReceipt}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:from-blue-700 hover:to-cyan-700 transition-all shadow-lg text-sm font-medium"
                >
                  <Download className="w-4 h-4" />
                  <span>Download PDF</span>
                </button>
                <button
                  onClick={handleEmailReceipt}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
                >
                  <Mail className="w-4 h-4" />
                  <span>Email Receipt</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
