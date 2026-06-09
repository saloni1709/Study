import { useNavigate } from "react-router";
import { ArrowLeft, TrendingUp, Calendar, DollarSign } from "lucide-react";

export function Earnings() {
  const navigate = useNavigate();

  const monthlyData = [
    { month: "Jan", amount: 45 },
    { month: "Feb", amount: 78 },
    { month: "Mar", amount: 124 },
    { month: "Apr", amount: 247 },
  ];

  const activeRentals = [
    {
      id: 1,
      item: "Scientific Calculator",
      renter: "Mike Chen",
      startDate: "Apr 15",
      endDate: "Apr 25",
      dailyRate: 3,
      days: 10,
    },
    {
      id: 2,
      item: "Engineering Drafter",
      renter: "Emma Wilson",
      startDate: "Apr 18",
      endDate: "Apr 22",
      dailyRate: 2,
      days: 4,
    },
  ];

  const transactions = [
    {
      id: 1,
      type: "Rental Income",
      item: "MacBook Pro M1",
      amount: 150,
      date: "Apr 18, 2026",
      status: "Completed",
    },
    {
      id: 2,
      type: "Deposit Refunded",
      item: "Scientific Calculator",
      amount: -20,
      date: "Apr 17, 2026",
      status: "Completed",
    },
    {
      id: 3,
      type: "Rental Income",
      item: "Engineering Drafter",
      amount: 24,
      date: "Apr 15, 2026",
      status: "Completed",
    },
  ];

  const maxAmount = Math.max(...monthlyData.map((d) => d.amount));

  return (
    <div className="pb-4">
      {/* Header */}
      <div className="bg-gradient-to-br from-green-600 to-green-800 text-white px-6 pt-8 pb-8 rounded-b-3xl">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => navigate(-1)}
            className="p-2 bg-white/20 rounded-xl hover:bg-white/30 transition"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-2xl font-bold">Earnings</h1>
        </div>

        <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6">
          <p className="text-green-100 mb-2">Total Earnings</p>
          <p className="text-4xl font-bold mb-1">$247.50</p>
          <div className="flex items-center gap-2 text-green-100">
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm">+45% from last month</span>
          </div>
        </div>
      </div>

      {/* Monthly Graph */}
      <div className="px-6 mt-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-bold text-gray-900">Monthly Overview</h2>
            <button className="flex items-center gap-2 text-sm text-blue-600 font-semibold">
              <Calendar className="w-4 h-4" />
              This Year
            </button>
          </div>

          <div className="flex items-end justify-between gap-4 h-40">
            {monthlyData.map((data) => (
              <div key={data.month} className="flex-1 flex flex-col items-center gap-2">
                <div className="flex-1 w-full flex items-end">
                  <div
                    className="w-full bg-gradient-to-t from-green-600 to-green-400 rounded-t-lg relative group"
                    style={{ height: `${(data.amount / maxAmount) * 100}%` }}
                  >
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition">
                      ${data.amount}
                    </div>
                  </div>
                </div>
                <span className="text-xs font-semibold text-gray-600">{data.month}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Active Rentals */}
      <div className="px-6 mt-6">
        <h2 className="font-bold text-gray-900 mb-4">Active Rentals</h2>
        <div className="space-y-3">
          {activeRentals.map((rental) => (
            <div
              key={rental.id}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-gray-900">{rental.item}</h3>
                  <p className="text-sm text-gray-600">Rented by {rental.renter}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-green-600">
                    ${rental.dailyRate * rental.days}
                  </p>
                  <p className="text-xs text-gray-500">{rental.days} days</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>{rental.startDate}</span>
                </div>
                <span>→</span>
                <span>{rental.endDate}</span>
              </div>
              <div className="mt-3 bg-green-50 border border-green-200 rounded-lg px-3 py-2">
                <p className="text-xs text-green-800">
                  <strong>Expected:</strong> ${rental.dailyRate * rental.days} on {rental.endDate}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Transaction History */}
      <div className="px-6 mt-6">
        <h2 className="font-bold text-gray-900 mb-4">Recent Transactions</h2>
        <div className="space-y-3">
          {transactions.map((transaction) => (
            <div
              key={transaction.id}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex items-center gap-4"
            >
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  transaction.amount > 0
                    ? "bg-green-100 text-green-600"
                    : "bg-yellow-100 text-yellow-600"
                }`}
              >
                <DollarSign className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">{transaction.type}</h3>
                <p className="text-sm text-gray-600">{transaction.item}</p>
                <p className="text-xs text-gray-500 mt-1">{transaction.date}</p>
              </div>
              <div className="text-right">
                <p
                  className={`font-bold ${
                    transaction.amount > 0 ? "text-green-600" : "text-yellow-600"
                  }`}
                >
                  {transaction.amount > 0 ? "+" : ""}${Math.abs(transaction.amount)}
                </p>
                <span className="text-xs text-green-600">{transaction.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Withdraw Button */}
      <div className="px-6 mt-6">
        <button className="w-full bg-green-600 text-white py-4 rounded-xl font-semibold hover:bg-green-700 transition">
          Withdraw to Bank Account
        </button>
      </div>
    </div>
  );
}
