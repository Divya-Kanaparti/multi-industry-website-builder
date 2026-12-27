import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

import {
  Receipt,
  Wallet,
  ArrowUpDown,
  Search,
  Download,
  RefreshCw,
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CreditCard,
} from 'lucide-react';

import { ordersApi } from '../api/endpoints';
import { useToast } from '../components/Toast';

const TIERS = [
  'Basic',
  'Standard',
  'Professional',
  'Premium',
];

const formatPrice = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);

const formatDate = (value) => {
  if (!value) return '—';

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return '—';

  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

const getTierName = (order) =>
  order.template_name ||
  order.templateName ||
  `Template #${order.templateId}`;

const getWebsiteName = (order) =>
  order.website_name ||
  order.websiteName ||
  `Website #${order.websiteId}`;

const getPreviousTier = (order) =>
  order.previous_template_name ||
  order.previousTemplateName ||
  '';

const getPaymentStatus = (order) =>
  order.paymentStatus ||
  order.payment_status ||
  'pending';

const getTransactionRef = (order) =>
  order.transactionRef ||
  order.transaction_ref ||
  '—';

const getTransactionType = (order) =>
  order.transaction_type ||
  order.transactionType ||
  '';


const escapeHtml = (value) =>
  String(value ?? '').replace(
    /[&<>"']/g,
    (character) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      })[character]
  );


function downloadReceipt(order) {
  const reference = getTransactionRef(order);

  const previousTier = getPreviousTier(order);

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>SiteForge Payment Receipt</title>

  <style>
    * {
      box-sizing: border-box;
    }

    body {
      font-family: Arial, sans-serif;
      background: #f1f5f9;
      color: #0f172a;
      padding: 24px;
      line-height: 1.6;
    }

    .receipt {
      max-width: 700px;
      margin: 30px auto;
      padding: 30px;
      background: white;
      border-radius: 16px;
      border: 1px solid #e2e8f0;
    }

    h1 {
      color: #2563eb;
      margin: 0;
    }

    .notice {
      padding: 12px;
      background: #fff7ed;
      color: #9a3412;
      border-radius: 8px;
      margin: 20px 0;
    }

    .item {
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 12px;
      padding: 12px 0;
      border-bottom: 1px solid #e2e8f0;
      overflow-wrap: anywhere;
    }

    .total {
      font-size: 26px;
      font-weight: bold;
      color: #2563eb;
    }

    .footer {
      text-align: center;
      color: #64748b;
      margin-top: 30px;
    }

    @media print {
      body {
        padding: 0;
        background: white;
      }

      .receipt {
        margin: 0;
        border: none;
        max-width: none;
      }
    }
  </style>
</head>

<body>

  <div class="receipt">

    <h1>SiteForge</h1>
    <h2>Payment Receipt</h2>

    <div class="notice">
      MOCK / SANDBOX PAYMENT — No real money was transferred.
      This is not a tax invoice.
    </div>

    <div class="item">
      <span>Transaction ID</span>
      <strong>${escapeHtml(reference)}</strong>
    </div>

    <div class="item">
      <span>Business Name</span>
      <strong>${escapeHtml(getWebsiteName(order))}</strong>
    </div>

    <div class="item">
      <span>Previous Tier</span>
      <strong>${escapeHtml(previousTier || 'None')}</strong>
    </div>

    <div class="item">
      <span>Purchased Tier</span>
      <strong>${escapeHtml(getTierName(order))}</strong>
    </div>

    <div class="item">
      <span>Payment Date</span>
      <strong>${escapeHtml(
        formatDate(order.createdAt || order.created_at)
      )}</strong>
    </div>

    <div class="item">
      <span>Payment Method</span>
      <strong>Mock Sandbox</strong>
    </div>

    <div class="item">
      <span>Payment Status</span>
      <strong>${escapeHtml(
        getPaymentStatus(order).toUpperCase()
      )}</strong>
    </div>

    <div class="item total">
      <span>Amount</span>
      <span>${escapeHtml(formatPrice(order.amount))}</span>
    </div>

    <div class="footer">
      Thank you for choosing SiteForge.
      <p>Multi-Industry Website Builder Platform</p>
    </div>

  </div>

</body>
</html>
`;

  const blob = new Blob([html], {
    type: 'text/html;charset=utf-8',
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');

  link.href = url;

  link.download = `SiteForge-Receipt-${reference.replace(
    /[^a-zA-Z0-9_-]/g,
    '_'
  )}.html`;

  document.body.appendChild(link);

  link.click();

  link.remove();

  setTimeout(() => URL.revokeObjectURL(url), 1000);
}


export default function PaymentHistoryPage() {
  const { showToast } = useToast();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [search, setSearch] = useState('');
  const [tierFilter, setTierFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const [refreshKey, setRefreshKey] = useState(0);


  useEffect(() => {
    let active = true;

    async function loadOrders() {
      setLoading(true);
      setError('');

      try {
        const data = await ordersApi.list();

        if (active) {
          setOrders(Array.isArray(data) ? data : []);
        }

      } catch (err) {
        if (active) {
          setError(
            err.message || 'Unable to load payment history.'
          );
        }

      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadOrders();

    return () => {
      active = false;
    };
  }, [refreshKey]);


  const paidOrders = useMemo(
    () =>
      orders.filter(
        (order) => getPaymentStatus(order) === 'paid'
      ),
    [orders]
  );


  const totalAmount = paidOrders.reduce(
    (sum, order) => sum + (Number(order.amount) || 0),
    0
  );


  const tierChanges = paidOrders.filter(
    (order) =>
      getTransactionType(order) === 'tier_change' ||
      (
        getPreviousTier(order) &&
        getPreviousTier(order) !== getTierName(order)
      )
  ).length;


  const filteredOrders = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return orders.filter((order) => {
      const website = getWebsiteName(order);
      const tier = getTierName(order);
      const previousTier = getPreviousTier(order);
      const reference = getTransactionRef(order);

      const matchesSearch = [
        website,
        tier,
        previousTier,
        reference,
      ].some((value) =>
        String(value).toLowerCase().includes(keyword)
      );

      const matchesTier =
        tierFilter === 'all' ||
        tier.toLowerCase() === tierFilter.toLowerCase();

      const matchesStatus =
        statusFilter === 'all' ||
        getPaymentStatus(order) === statusFilter;

      return (
        matchesSearch &&
        matchesTier &&
        matchesStatus
      );
    });
  }, [orders, search, tierFilter, statusFilter]);


  const handleDownload = (order) => {
    downloadReceipt(order);

    showToast('Receipt download started.', 'success');
  };


  const stats = [
    {
      label: 'Total Simulated Payments',
      value: formatPrice(totalAmount),
      Icon: Wallet,
      color: '#2563eb',
    },
    {
      label: 'Successful Transactions',
      value: paidOrders.length,
      Icon: CreditCard,
      color: '#10b981',
    },
    {
      label: 'Tier Changes',
      value: tierChanges,
      Icon: ArrowUpDown,
      color: '#8b5cf6',
    },
  ];


  return (
    <div className="page-shell">
      <div className="container">

        {/* Header */}
        <Link
          to="/dashboard"
          className="btn btn-ghost btn-sm"
          style={{ marginBottom: 20 }}
        >
          <ArrowLeft size={16} />
          Back to Dashboard
        </Link>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 16,
            marginBottom: 24,
          }}
        >
          <div>
            <h1>Payment History</h1>

            <p style={{ color: 'var(--text-muted)' }}>
              View your website purchases, tier changes
              and payment receipts.
            </p>
          </div>

          <button
            type="button"
            className="btn btn-secondary"
            disabled={loading}
            onClick={() =>
              setRefreshKey((previous) => previous + 1)
            }
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>


        {/* Sandbox notice */}
        <div
          className="card"
          style={{ marginBottom: 24 }}
        >
          <div
            className="card-body"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <AlertCircle
              size={22}
              color="#d97706"
              style={{ flexShrink: 0 }}
            />

            <span>
              All transactions are simulated sandbox
              payments. No real money is transferred.
            </span>
          </div>
        </div>


        {/* Summary cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns:
              'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
            gap: 16,
            marginBottom: 24,
          }}
        >
          {stats.map(({ label, value, Icon, color }) => (
            <div className="card" key={label}>
              <div
                className="card-body"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                }}
              >
                <div>
                  <p
                    style={{
                      color: 'var(--text-muted)',
                      fontSize: 13,
                      fontWeight: 600,
                      marginBottom: 8,
                    }}
                  >
                    {label}
                  </p>

                  <h2 style={{ color, margin: 0 }}>
                    {loading ? '—' : value}
                  </h2>
                </div>

                <Icon
                  size={28}
                  color={color}
                  style={{ flexShrink: 0 }}
                />
              </div>
            </div>
          ))}
        </div>


        {/* Filters */}
        <div
          className="card"
          style={{ marginBottom: 24 }}
        >
          <div
            className="card-body"
            style={{
              display: 'grid',
              gridTemplateColumns:
                'repeat(auto-fit, minmax(min(100%, 200px), 1fr))',
              gap: 14,
            }}
          >
            <div style={{ position: 'relative' }}>
              <Search
                size={18}
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: 12,
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)',
                }}
              />

              <input
                type="search"
                aria-label="Search transactions"
                className="form-input"
                placeholder="Search transactions..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{
                  paddingLeft: 38,
                  width: '100%',
                  minWidth: 0,
                }}
              />
            </div>

            <select
              aria-label="Filter by tier"
              className="form-input"
              value={tierFilter}
              onChange={(e) =>
                setTierFilter(e.target.value)
              }
              style={{ width: '100%', minWidth: 0 }}
            >
              <option value="all">All Tiers</option>

              {TIERS.map((tier) => (
                <option key={tier} value={tier}>
                  {tier}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by payment status"
              className="form-input"
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value)
              }
              style={{ width: '100%', minWidth: 0 }}
            >
              <option value="all">All Statuses</option>
              <option value="paid">Paid</option>
              <option value="pending">Pending</option>
              <option value="failed">Failed</option>
            </select>
          </div>
        </div>


        {/* Loading */}
        {loading && (
          <div
            className="card card-body"
            role="status"
            style={{ textAlign: 'center', padding: 40 }}
          >
            Loading payment history...
          </div>
        )}


        {/* Error */}
        {!loading && error && (
          <div className="alert alert-danger" role="alert">
            <AlertCircle size={18} />
            {error}
          </div>
        )}


        {/* Empty state */}
        {!loading && !error && filteredOrders.length === 0 && (
          <div
            className="card card-body"
            style={{ textAlign: 'center', padding: 40 }}
          >
            <Receipt
              size={46}
              style={{
                color: 'var(--text-muted)',
                marginBottom: 16,
              }}
            />

            <h3>
              {orders.length === 0
                ? 'No payments yet'
                : 'No matching transactions'}
            </h3>

            <p
              style={{
                color: 'var(--text-muted)',
                marginBottom: 20,
              }}
            >
              {orders.length === 0
                ? 'Your website purchases will appear here.'
                : 'Try changing your search or filters.'}
            </p>

            {orders.length === 0 && (
              <Link
                to="/dashboard"
                className="btn btn-primary"
              >
                Go to Dashboard
              </Link>
            )}
          </div>
        )}


        {/* Transaction list */}
        {!loading && !error && filteredOrders.length > 0 && (
          <>
            <h2 style={{ marginBottom: 16 }}>
              Transactions ({filteredOrders.length})
            </h2>

            <div
              style={{
                display: 'grid',
                gap: 16,
              }}
            >
              {filteredOrders.map((order) => {
                const previousTier = getPreviousTier(order);
                const currentTier = getTierName(order);
                const status = getPaymentStatus(order);

                const statusColor =
                  status === 'paid'
                    ? '#10b981'
                    : status === 'failed'
                    ? '#ef4444'
                    : '#d97706';

                return (
                  <article
                    className="card"
                    key={order.id}
                    style={{
                      minWidth: 0,
                      borderLeft: '4px solid #2563eb',
                    }}
                  >
                    <div className="card-body">

                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'flex-start',
                          flexWrap: 'wrap',
                          gap: 16,
                        }}
                      >

                        <div
                          style={{
                            flex: '1 1 200px',
                            minWidth: 0,
                            overflowWrap: 'anywhere',
                          }}
                        >
                          <h3>{getWebsiteName(order)}</h3>

                          <p
                            style={{
                              color: 'var(--text-muted)',
                              fontSize: 13,
                              marginTop: 6,
                            }}
                          >
                            {formatDate(
                              order.createdAt ||
                              order.created_at
                            )}
                          </p>

                          <p
                            style={{
                              fontSize: 12,
                              color: 'var(--text-muted)',
                              marginTop: 6,
                            }}
                          >
                            {getTransactionRef(order)}
                          </p>
                        </div>

                        <div>
                          <h2 style={{ margin: 0 }}>
                            {formatPrice(order.amount)}
                          </h2>

                          <span
                            style={{
                              color: statusColor,
                              fontSize: 13,
                              fontWeight: 700,
                              textTransform: 'capitalize',
                            }}
                          >
                            ● {status}
                          </span>
                        </div>
                      </div>


                      {/* Tier information */}
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          flexWrap: 'wrap',
                          gap: 10,
                          marginTop: 20,
                          marginBottom: 20,
                        }}
                      >
                        {previousTier ? (
                          <>
                            <span>Previous: {previousTier}</span>

                            <ArrowRight size={17} />

                            <strong style={{ color: '#6366f1' }}>
                              {currentTier}
                            </strong>

                            <span
                              style={{
                                color: 'var(--text-muted)',
                                fontSize: 12,
                              }}
                            >
                              {previousTier === currentTier
                                ? 'Repeat Purchase'
                                : 'Tier Change'}
                            </span>
                          </>
                        ) : (
                          <>
                            <strong style={{ color: '#6366f1' }}>
                              {currentTier}
                            </strong>

                            <span
                              style={{
                                color: 'var(--text-muted)',
                                fontSize: 13,
                              }}
                            >
                              Initial Purchase
                            </span>
                          </>
                        )}
                      </div>


                      {/* Receipt action */}
                      {status === 'paid' && (
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          onClick={() => handleDownload(order)}
                          style={{
                            maxWidth: '100%',
                            whiteSpace: 'normal',
                          }}
                        >
                          <Download size={16} />
                          Download Receipt
                        </button>
                      )}

                    </div>
                  </article>
                );
              })}
            </div>
          </>
        )}

      </div>
    </div>
  );
}