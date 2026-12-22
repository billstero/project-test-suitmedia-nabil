import React from 'react';

export default function PostCard({ post }) {
  const formatDate = (dateString) => {
    const options = { day: 'numeric', month: 'long', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('id-ID', options).toUpperCase();
  };

  const rawUrl =
    post.small_image?.[0]?.url ||
    post.medium_image?.[0]?.url ||
    '';

  const thumbnailUrl = rawUrl
    ? rawUrl.replace('https://assets.suitdev.com', '')
    : `https://picsum.photos/seed/${post.id}/400/300`;

  return (
    <article className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col h-full border border-gray-100">
      <div className="w-full aspect-[4/3] overflow-hidden bg-gray-200">
        <img
          src={thumbnailUrl}
          alt={post.title}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = `https://picsum.photos/seed/${post.id}/400/300`;
          }}
        />
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <time className="text-xs font-semibold text-gray-400 tracking-wide mb-2">
          {formatDate(post.published_at)}
        </time>
        <h3 className="text-base font-bold text-gray-800 leading-snug line-clamp-3">
          {post.title}
        </h3>
      </div>
    </article>
  );
}