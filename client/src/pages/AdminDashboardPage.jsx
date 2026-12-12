import { useCallback, useEffect, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function AdminDashboardPage() {
  const [borrowRequests, setBorrowRequests] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updatingId, setUpdatingId] = useState(null);

  const token = localStorage.getItem('token');

  const fetchAdminData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const headers = { Authorization: `Bearer ${token}` };
      const [reqRes, bookRes] = await Promise.all([
        fetch(`${API_URL}/borrow-requests`, { headers }),
        fetch(`${API_URL}/bookings`, { headers }),
      ]);

      if (!reqRes.ok || !bookRes.ok) {
        throw new Error('Librarian access required to view circulation records.');
      }

      const [reqData, bookData] = await Promise.all([
        reqRes.json(),
        bookRes.json(),
      ]);
      setBorrowRequests(Array.isArray(reqData) ? reqData : []);
      setBookings(Array.isArray(bookData) ? bookData : []);
    } catch (err) {
      setError(err.message || 'Unable to load admin records.');
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchAdminData();
  }, [fetchAdminData]);

  const handleStatusUpdate = async (id, status) => {
    setUpdatingId(id);
    setError('');
    try {
      const response = await fetch(`${API_URL}/borrow-requests/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Failed to update status');
      }

      setBorrowRequests((prev) =>
        prev.map((item) => (item.id === id ? data : item)),
      );
    } catch (err) {
      setError(err.message || 'Update failed.');
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <section className="container page-section">
      <div className="auth-header">
        <p className="eyebrow">Librarian Desk</p>
        <h1 className="page-title">Circulation &amp; Space Management</h1>
        <p className="page-subtitle">
          Approve or close borrow requests and review confirmed study space bookings.
        </p>
      </div>

      {error && (
        <div className="form-alert form-alert-error" role="alert">
          {error}
        </div>
      )}

      {loading ? (
        <p className="page-subtitle">Loading circulation records...</p>
      ) : (
        <div className="admin-sections">
          <div className="admin-panel">
            <h2 className="admin-panel-title">Borrow Requests</h2>
            {borrowRequests.length === 0 ? (
              <p className="page-subtitle">No borrow requests recorded.</p>
            ) : (
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Book</th>
                      <th>Patron</th>
                      <th>Status</th>
                      <th>Fine</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {borrowRequests.map((req) => (
                      <tr key={req.id}>
                        <td>{req.book?.title || `Book #${req.bookId}`}</td>
                        <td>{req.user?.email || `User #${req.userId}`}</td>
                        <td>{req.status}</td>
                        <td>${Number(req.fineAmount || 0).toFixed(2)}</td>
                        <td className="admin-actions-cell">
                          {req.status === 'PENDING' && (
                            <>
                              <button
                                type="button"
                                disabled={updatingId === req.id}
                                onClick={() => handleStatusUpdate(req.id, 'APPROVED')}
                                className="nav-button"
                              >
                                Approve
                              </button>
                              <button
                                type="button"
                                disabled={updatingId === req.id}
                                onClick={() => handleStatusUpdate(req.id, 'REJECTED')}
                                className="nav-button"
                              >
                                Reject
                              </button>
                            </>
                          )}
                          {req.status === 'APPROVED' && (
                            <button
                              type="button"
                              disabled={updatingId === req.id}
                              onClick={() => handleStatusUpdate(req.id, 'RETURNED')}
                              className="btn btn-primary"
                            >
                              Mark Returned
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div className="admin-panel">
            <h2 className="admin-panel-title">Space Bookings</h2>
            {bookings.length === 0 ? (
              <p className="page-subtitle">No space bookings recorded.</p>
            ) : (
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Space</th>
                      <th>Patron</th>
                      <th>Date</th>
                      <th>Window</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map((b) => (
                      <tr key={b.id}>
                        <td>{b.space?.name || `Space #${b.spaceId}`}</td>
                        <td>{b.user?.email || `User #${b.userId}`}</td>
                        <td>{new Date(b.date).toLocaleDateString()}</td>
                        <td>
                          {new Date(b.startTime).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}{' '}
                          –{' '}
                          {new Date(b.endTime).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </td>
                        <td>{b.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

