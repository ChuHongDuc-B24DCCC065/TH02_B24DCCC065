import React, { useEffect, useState } from "react";
import { getNewsApi } from "../sever/api";
import type { News } from "../types/tt";

const NewsApp: React.FC = () => {
  const [news, setNews] = useState<News[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await getNewsApi();
        const data = response.data;
        

        if (data && Array.isArray(data)) {
          setNews(data);
        } else if (data && data.results && Array.isArray(data.results)) {
          setNews(data.results);
        } else if (data && data.articles && Array.isArray(data.articles)) {
          setNews(data.articles);
        } else {
          setNews([]);
          setError("Không có dữ liệu tin tức");
        }
      } catch (err) {
        setError("Lỗi khi tải danh sách tin tức");
        console.error("Lỗi:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);


  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("vi-VN", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };


  const getAuthors = (authors: { name: string }[] | undefined) => {
    if (!authors || authors.length === 0) return "Không rõ tác giả";
    return authors.map(author => author.name).join(", ");
  };

  if (loading) {
    return (
      <div className="loading">
        <h2>Bài 3: Tin tức</h2>
        <p>Đang tải tin tức...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error">
        <h2>Bài 3: Tin tức</h2>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="news-app">
      <h2>Bài 3: Tin tức </h2>
      
      {news.length === 0 ? (
        <p>Không có tin tức để hiển thị</p>
      ) : (
        <div className="news-grid">
          {news.map((article) => (
            <div key={article.id} className="news-card">
              <div className="news-image">
                <img 
                  src={article.image_url} 
                  alt={article.title}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://via.placeholder.com/300x200?text=No+Image";
                  }}
                />
              </div>
              
              <div className="news-content">
                <h3 className="news-title">{article.title}</h3>
                
                <p className="news-summary">
                  {article.summary && article.summary.length > 150 
                    ? `${article.summary.substring(0, 150)}...` 
                    : article.summary || "Không có mô tả"
                  }
                </p>
                
                <div className="news-meta">
                  <span className="news-authors">
                    {getAuthors(article.authors)}
                  </span>
                  <span className="news-date">{formatDate(article.published_at)}</span>
                </div>
                
                <a 
                  href={article.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="news-link"
                >
                  Đọc tin gốc →
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default NewsApp;