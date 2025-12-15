import { useState } from 'react';
import { 
  DollarSign,
  CreditCard,
  Download,
  Calendar,
  CheckCircle,
  AlertCircle,
  Clock,
  TrendingUp,
  FileText
} from 'lucide-react';

interface BillingPaymentProps {
  language: string;
}

export function BillingPayment({ language }: BillingPaymentProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'invoices' | 'payment'>('overview');

  const accountSummary = {
    currentBalance: 12450,
    dueDate: '2024-12-20',
    lastPayment: { amount: 8750, date: '2024-11-15' },
    autopayEnabled: false
  };

  const invoices = [
    {
      id: 'INV-2024-12-001',
      date: '2024-12-01',
      dueDate: '2024-12-20',
      amount: 12450,
      status: 'Outstanding',
      items: [
        { description: 'Rent', amount: 8000 },
        { description: 'Management Fee', amount: 2000 },
        { description: 'Carpark', amount: 1800 },
        { description: 'AC & Chilled Water', amount: 650 },
      ]
    },
    {
      id: 'INV-2024-11-001',
      date: '2024-11-01',
      dueDate: '2024-11-20',
      amount: 8750,
      status: 'Paid',
      paidDate: '2024-11-15',
      items: [
        { description: 'Rent', amount: 8000 },
        { description: 'Carpark', amount: 750 },
      ]
    },
  ];

  const paymentMethods = [
    {
      id: 'card-1',
      type: 'Credit Card',
      last4: '4242',
      brand: 'Visa',
      expiry: '12/25',
      isDefault: true
    },
    {
      id: 'bank-1',
      type: 'Bank Account',
      last4: '7890',
      bank: 'HSBC',
      isDefault: false
    }
  ];

  const paymentHistory = [
    { date: '2024-11-15', invoice: 'INV-2024-11-001', amount: 8750, method: 'Credit Card ****4242', status: 'Completed' },
    { date: '2024-10-18', invoice: 'INV-2024-10-001', amount: 8750, method: 'FPS', status: 'Completed' },
    { date: '2024-09-12', invoice: 'INV-2024-09-001', amount: 8750, method: 'Bank Transfer', status: 'Completed' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-gray-900 mb-1">Billing & Payment</h1>
          <p className="text-gray-600">Manage your invoices and payments</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <div className="flex gap-6">
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'invoices', label: 'Invoices' },
            { id: 'payment', label: 'Make Payment' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`pb-4 px-2 transition-colors relative ${
                activeTab === tab.id
                  ? 'text-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Account Summary */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-orange-500 to-red-500 text-white rounded-xl p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                  <DollarSign className="w-6 h-6" />
                </div>
                <span className="text-xs bg-white/20 px-2 py-1 rounded-full">Due Soon</span>
              </div>
              <div className="text-3xl mb-1">${accountSummary.currentBalance.toLocaleString()}</div>
              <div className="text-sm text-white/80">Current Balance</div>
              <div className="mt-4 pt-4 border-t border-white/20">
                <div className="text-xs text-white/80 mb-1">Due Date</div>
                <div className="text-sm">{accountSummary.dueDate}</div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
              </div>
              <div className="text-2xl text-gray-900 mb-1">${accountSummary.lastPayment.amount.toLocaleString()}</div>
              <div className="text-sm text-gray-600">Last Payment</div>
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="text-xs text-gray-500 mb-1">Payment Date</div>
                <div className="text-sm text-gray-900">{accountSummary.lastPayment.date}</div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <CreditCard className="w-6 h-6 text-blue-600" />
                </div>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  accountSummary.autopayEnabled 
                    ? 'bg-green-100 text-green-700'
                    : 'bg-gray-100 text-gray-700'
                }`}>
                  {accountSummary.autopayEnabled ? 'Enabled' : 'Disabled'}
                </span>
              </div>
              <div className="text-gray-900 mb-1">AutoPay</div>
              <div className="text-sm text-gray-600">Automatic payment</div>
              <div className="mt-4 pt-4 border-t border-gray-200">
                <button className="text-sm text-blue-600 hover:text-blue-700">
                  {accountSummary.autopayEnabled ? 'Manage' : 'Set up AutoPay'}
                </button>
              </div>
            </div>
          </div>

          {/* Outstanding Alert */}
          {accountSummary.currentBalance > 0 && (
            <div className="bg-orange-50 border border-orange-200 rounded-xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <AlertCircle className="w-6 h-6 text-orange-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-gray-900 mb-1">Payment Due</h3>
                  <p className="text-gray-600 mb-4">
                    You have an outstanding balance of ${accountSummary.currentBalance.toLocaleString()} due on {accountSummary.dueDate}.
                  </p>
                  <button
                    onClick={() => setActiveTab('payment')}
                    className="bg-orange-600 text-white px-6 py-2 rounded-lg hover:bg-orange-700 transition-colors"
                  >
                    Make Payment Now
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Payment History Chart */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-gray-900">Payment History</h2>
              <button className="text-sm text-blue-600 hover:text-blue-700">View All</button>
            </div>
            <div className="space-y-4">
              {paymentHistory.slice(0, 3).map((payment, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-900 mb-1">{payment.invoice}</div>
                      <div className="text-xs text-gray-600">{payment.date} • {payment.method}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-900">${payment.amount.toLocaleString()}</div>
                    <div className="text-xs text-green-600">{payment.status}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FileText className="w-6 h-6 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-gray-900 mb-1">Download Statements</h3>
                  <p className="text-sm text-gray-600 mb-4">Get your monthly billing statements</p>
                  <button
                    onClick={() => setActiveTab('invoices')}
                    className="text-sm text-blue-600 hover:text-blue-700"
                  >
                    View Invoices
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <CreditCard className="w-6 h-6 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-gray-900 mb-1">Payment Methods</h3>
                  <p className="text-sm text-gray-600 mb-4">Manage your saved payment methods</p>
                  <button className="text-sm text-blue-600 hover:text-blue-700">
                    Manage Methods
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'invoices' && (
        <div className="space-y-6">
          {invoices.map((invoice) => (
            <div key={invoice.id} className="bg-white rounded-xl border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-blue-600">{invoice.id}</span>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        invoice.status === 'Paid'
                          ? 'bg-green-100 text-green-700'
                          : invoice.status === 'Outstanding'
                          ? 'bg-orange-100 text-orange-700'
                          : 'bg-gray-100 text-gray-700'
                      }`}>
                        {invoice.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span>Invoice Date: {invoice.date}</span>
                      <span>•</span>
                      <span>Due Date: {invoice.dueDate}</span>
                      {invoice.paidDate && (
                        <>
                          <span>•</span>
                          <span>Paid: {invoice.paidDate}</span>
                        </>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl text-gray-900 mb-1">${invoice.amount.toLocaleString()}</div>
                    <button className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-2">
                      <Download className="w-4 h-4" />
                      Download PDF
                    </button>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-sm text-gray-900 mb-4">Invoice Details</h3>
                <div className="space-y-3">
                  {invoice.items.map((item, index) => (
                    <div key={index} className="flex items-center justify-between py-2">
                      <span className="text-sm text-gray-600">{item.description}</span>
                      <span className="text-sm text-gray-900">${item.amount.toLocaleString()}</span>
                    </div>
                  ))}
                  <div className="flex items-center justify-between py-3 border-t border-gray-200">
                    <span className="text-gray-900">Total Amount</span>
                    <span className="text-lg text-gray-900">${invoice.amount.toLocaleString()}</span>
                  </div>
                </div>

                {invoice.status === 'Outstanding' && (
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <button
                      onClick={() => setActiveTab('payment')}
                      className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Pay Now
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'payment' && (
        <div className="space-y-6">
          {/* Payment Amount */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-gray-900 mb-6">Payment Amount</h2>
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-gray-600">Outstanding Balance</span>
                <span className="text-2xl text-gray-900">${accountSummary.currentBalance.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Due Date</span>
                <span className="text-orange-600 flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {accountSummary.dueDate}
                </span>
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-gray-900 mb-6">Select Payment Method</h2>
            <div className="space-y-4">
              {paymentMethods.map((method) => (
                <div key={method.id} className="border-2 border-gray-200 rounded-lg p-4 hover:border-blue-400 transition-colors cursor-pointer">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <CreditCard className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <div className="text-sm text-gray-900 mb-1">
                          {method.type === 'Credit Card' ? `${method.brand} ending in ${method.last4}` : `${method.bank} ending in ${method.last4}`}
                        </div>
                        <div className="text-xs text-gray-600">
                          {method.type === 'Credit Card' && `Expires ${method.expiry}`}
                          {method.isDefault && <span className="text-blue-600"> • Default</span>}
                        </div>
                      </div>
                    </div>
                    <input type="radio" name="payment-method" defaultChecked={method.isDefault} />
                  </div>
                </div>
              ))}

              <button className="w-full border-2 border-dashed border-gray-300 rounded-lg p-4 hover:border-blue-400 transition-colors text-sm text-gray-600 hover:text-gray-900">
                + Add New Payment Method
              </button>
            </div>
          </div>

          {/* Payment Options */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-gray-900 mb-6">Other Payment Options</h2>
            <div className="grid md:grid-cols-3 gap-4">
              <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-blue-400 transition-colors">
                <div className="text-sm text-gray-900 mb-1">FPS</div>
                <div className="text-xs text-gray-600">Fast Payment System</div>
              </button>
              <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-blue-400 transition-colors">
                <div className="text-sm text-gray-900 mb-1">Bank Transfer</div>
                <div className="text-xs text-gray-600">Direct bank transfer</div>
              </button>
              <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-blue-400 transition-colors">
                <div className="text-sm text-gray-900 mb-1">Digital Wallet</div>
                <div className="text-xs text-gray-600">PayMe, AlipayHK, etc.</div>
              </button>
            </div>
          </div>

          {/* Confirm Payment */}
          <div className="flex items-center justify-end gap-4 pt-6">
            <button
              onClick={() => setActiveTab('overview')}
              className="px-6 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              Confirm Payment ${accountSummary.currentBalance.toLocaleString()}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
