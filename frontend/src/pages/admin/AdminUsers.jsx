import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { FiSearch, FiShield, FiToggleLeft, FiToggleRight } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { userAPI } from '../../services/api';
import { formatDate } from '../../utils/helpers';

export default function AdminUsers() {
  const qc = useQueryClient();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');

  const { data, isLoading } = useQuery({
    queryKey: ['admin-users', page, search],
    queryFn: () => userAPI.adminGetAll({ page, limit: 15, search }).then((r) => r.data),
  });

  const updateMut = useMutation({
    mutationFn: ({ id, data }) => userAPI.adminUpdate(id, data),
    onSuccess: () => { qc.invalidateQueries(['admin-users']); toast.success('User updated!'); },
    onError: (err) => toast.error(err?.message || 'Update failed'),
  });

  const toggleActive = (user) => {
    if (!confirm(`${user.isActive ? 'Deactivate' : 'Activate'} ${user.name}?`)) return;
    updateMut.mutate({ id: user._id, data: { isActive: !user.isActive } });
  };

  const toggleAdmin = (user) => {
    if (!confirm(`${user.role === 'admin' ? 'Remove admin from' : 'Make admin'}: ${user.name}?`)) return;
    updateMut.mutate({ id: user._id, data: { role: user.role === 'admin' ? 'user' : 'admin' } });
  };

  return (
    <div className="space-y-5">
      <div className="relative max-w-xs">
        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-brown-700/40" size={15} />
        <input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Search users..." className="input-field pl-9 text-sm py-2.5" />
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-cream-200 bg-cream-50">
                <th className="text-left py-3.5 px-4 font-semibold text-brown-700/70">User</th>
                <th className="text-left py-3.5 px-4 font-semibold text-brown-700/70">Joined</th>
                <th className="text-left py-3.5 px-4 font-semibold text-brown-700/70">Role</th>
                <th className="text-left py-3.5 px-4 font-semibold text-brown-700/70">Status</th>
                <th className="text-left py-3.5 px-4 font-semibold text-brown-700/70">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-100">
              {isLoading ? Array.from({ length: 5 }).map((_, i) => (
                <tr key={i}>{Array.from({ length: 5 }).map((_, j) => <td key={j} className="py-3 px-4"><div className="skeleton h-4 rounded" /></td>)}</tr>
              )) : data?.users?.map((user) => (
                <tr key={user._id} className="hover:bg-cream-50 transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gold-gradient rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                        {user.name?.[0]?.toUpperCase()}
                      </div>
                      <div>
                        <p className="font-medium text-brown-900">{user.name}</p>
                        <p className="text-xs text-brown-700/50">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-brown-700/60 text-xs">{formatDate(user.createdAt)}</td>
                  <td className="py-3 px-4">
                    <span className={`badge ${user.role === 'admin' ? 'bg-gold-100 text-gold-700' : 'bg-cream-200 text-brown-700/60'} capitalize`}>{user.role}</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`badge ${user.isActive ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'}`}>{user.isActive ? 'Active' : 'Inactive'}</span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex gap-2">
                      <button onClick={() => toggleAdmin(user)} title={user.role === 'admin' ? 'Remove Admin' : 'Make Admin'} className={`p-1.5 rounded-lg transition-colors ${user.role === 'admin' ? 'text-gold-600 hover:bg-gold-50' : 'text-brown-700/40 hover:bg-cream-100'}`}>
                        <FiShield size={14} />
                      </button>
                      <button onClick={() => toggleActive(user)} title={user.isActive ? 'Deactivate' : 'Activate'} className={`p-1.5 rounded-lg transition-colors ${user.isActive ? 'text-green-600 hover:bg-green-50' : 'text-red-500 hover:bg-red-50'}`}>
                        {user.isActive ? <FiToggleRight size={16} /> : <FiToggleLeft size={16} />}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {data?.pagination?.pages > 1 && (
          <div className="flex justify-between items-center px-4 py-3 border-t border-cream-100">
            <p className="text-xs text-brown-700/50">{data.pagination.total} total users</p>
            <div className="flex gap-2">
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="btn-ghost text-xs px-3 py-1.5 disabled:opacity-40">Previous</button>
              <button onClick={() => setPage(p => p + 1)} disabled={page === data.pagination.pages} className="btn-ghost text-xs px-3 py-1.5 disabled:opacity-40">Next</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
