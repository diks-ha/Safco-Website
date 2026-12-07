"use client";
import { Dashboard } from "@/components/Dashboard";
import { useGetQueriesQuery } from "@/redux/api/queriesApi";
import { useMemo, useState } from "react";

export default function Home() {
  const { data: queries, isFetching } = useGetQueriesQuery();

  //const [session, setSession] = useState(() => readStoredSession());
  const [products, setProducts] = useState([]);
  const [collections, setCollections] = useState([]);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  // const [productForm, setProductForm] = useState(emptyProductForm);
  const [editingProductId, setEditingProductId] = useState(null);
  const [formErrors, setFormErrors] = useState({});

  const [blogs, setBlogs] = useState([]);
  const [isBlogModalOpen, setIsBlogModalOpen] = useState(false);
  //const [blogForm, setBlogForm] = useState(emptyBlogForm);
  const [editingBlogId, setEditingBlogId] = useState(null);

  const [analytics, setAnalytics] = useState({
    totals: { totalVisits: 0, uniqueVisitors: 0, activeVisitors24h: 0 },
    trafficByDay: [],
    topPages: [],
    topSources: [],
    topCountries: [],
    topCities: [],
    deviceSplit: [],
    browserSplit: [],
  });
  const [isInitialLoadDone, setIsInitialLoadDone] = useState(false);
  const [initialLoadError, setInitialLoadError] = useState("");

  const productStats = useMemo(() => {
    const totalProducts: number = products.length;
    const totalQueries: number = queries?.length || 0;
    const totalBlogs: number = blogs.length;
    const liveProducts: number = 0
    // const liveProducts: number = products.filter(
    //   (product) => product.isLive !== false,
    // ).length;

    return {
      totalProducts,
      totalQueries,
      totalBlogs,
      liveProducts,
    };
  }, [products, queries, blogs]);

  return <Dashboard productStats={productStats} analytics={analytics} />;
}
