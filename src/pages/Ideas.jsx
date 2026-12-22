import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Banner from '../components/Banner';
import PostCard from '../components/PostCard';
import Pagination from '../components/Pagination';

export default function Ideas() {
  // Read initial state from URL parameters so it persists on refresh
  const getInitialParams = () => {
    const params = new URLSearchParams(window.location.search);
    return {
      page: Number(params.get('page')) || 1,
      size: [10, 20, 50].includes(Number(params.get('size'))) ? Number(params.get('size')) : 10,
      sort: params.get('sort') === 'published_at' ? 'published_at' : '-published_at',
    };
  };

  const initial = getInitialParams();
  const [page, setPage] = useState(initial.page);
  const [size, setSize] = useState(initial.size);
  const [sort, setSort] = useState(initial.sort);

  const [posts, setPosts] = useState([]);
  const [meta, setMeta] = useState({ total: 0, last_page: 1, from: 0, to: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Sync URL query params whenever state changes
  useEffect(() => {
    const params = new URLSearchParams();
    params.set('page', page);
    params.set('size', size);
    params.set('sort', sort);
    window.history.replaceState({}, '', `${window.location.pathname}?${params.toString()}`);
  }, [page, size, sort]);

  // Fetch data from proxied API
  useEffect(() => {
    const fetchIdeas = async () => {
      setLoading(true);
      setError(null);
      try {
        const url = `/api/ideas?page[number]=${page}&page[size]=${size}&append[]=small_image&append[]=medium_image&sort=${sort}`;
        const response = await fetch(url, {
          headers: { Accept: 'application/json' },
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        setPosts(result.data || []);
        setMeta({
          total: result.meta?.total || 0,
          last_page: result.meta?.last_page || 1,
          from: result.meta?.from || 0,
          to: result.meta?.to || 0,
        });
      } catch (err) {
        setError('Gagal memuat data. Pastikan konfigurasi proxy berjalan.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchIdeas();
  }, [page, size, sort]);

  // Reset to page 1 when changing sort or items per page
  const handleSizeChange = (e) => {
    setSize(Number(e.target.value));
    setPage(1);
  };

  const handleSortChange = (e) => {
    setSort(e.target.value);
    setPage(1);
  };

  const handlePageChange = (newPage) => {
    setPage(newPage);
    window.scrollTo({ top: 400, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Header activeMenu="Ideas" />
      <Banner />

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Controls Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 text-sm text-gray-700">
          <div>
            Showing <span className="font-semibold">{meta.from} - {meta.to}</span> of{' '}
            <span className="font-semibold">{meta.total}</span>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            {/* Show per page */}
            <div className="flex items-center gap-2">
              <label htmlFor="show-per-page">Show per page:</label>
              <select
                id="show-per-page"
                value={size}
                onChange={handleSizeChange}
                className="border border-gray-300 rounded-full px-4 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-[#FF6600]"
              >
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={50}>50</option>
              </select>
            </div>

            {/* Sort by */}
            <div className="flex items-center gap-2">
              <label htmlFor="sort-by">Sort by:</label>
              <select
                id="sort-by"
                value={sort}
                onChange={handleSortChange}
                className="border border-gray-300 rounded-full px-4 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-[#FF6600]"
              >
                <option value="-published_at">Newest</option>
                <option value="published_at">Oldest</option>
              </select>
            </div>
          </div>
        </div>

        {/* Content Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: size > 8 ? 8 : size }).map((_, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl h-80 animate-pulse border border-gray-100"
              />
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-16 text-red-500 font-medium">{error}</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}

        {/* Pagination */}
        {!loading && !error && (
          <Pagination
            currentPage={page}
            totalPages={meta.last_page}
            onPageChange={handlePageChange}
          />
        )}
      </main>
    </div>
  );
}