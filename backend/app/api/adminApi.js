const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

const request = async (path, options = {}) => {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  })

  if (!response.ok) {
    let message = `Request failed: ${response.status}`
    try {
      const errorData = await response.json()
      if (errorData?.message) {
        message = errorData.message
      }
    } catch {
      // Ignore parse errors and use fallback message
    }
    throw new Error(message)
  }

  return response.json()
}

const withClientId = (record) => ({
  ...record,
  id: record._id,
})

export const getProducts = async () => {
  const products = await request('/products')
  return products.map(withClientId)
}

export const createProduct = async (payload) => {
  const product = await request('/products', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
  return withClientId(product)
}

export const updateProduct = async (id, payload) => {
  const product = await request(`/products/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  })
  return withClientId(product)
}

export const deleteProduct = (id) =>
  request(`/products/${id}`, {
    method: 'DELETE',
  })

export const getCollections = async () => {
  const collections = await request('/collections')
  return collections.map(withClientId)
}

export const createCollection = async (payload) => {
  const collection = await request('/collections', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
  return withClientId(collection)
}

export const updateCollection = async (id, payload) => {
  const collection = await request(`/collections/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  })
  return withClientId(collection)
}

export const deleteCollection = (id) =>
  request(`/collections/${id}`, {
    method: 'DELETE',
  })

export const getSubcategories = async (collectionSlug) => {
  if (!collectionSlug) return []

  const query = `?collectionSlug=${encodeURIComponent(collectionSlug)}`
  const subcategories = await request(`/subcategories${query}`)
  return subcategories.map(withClientId)
}

export const createSubcategory = async (payload) => {
  const subcategory = await request('/subcategories', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
  return withClientId(subcategory)
}

export const deleteSubcategory = (id) =>
  request(`/subcategories/${id}`, {
    method: 'DELETE',
  })

export const getBlogs = async () => {
  const blogs = await request('/blogs')
  return blogs.map(withClientId)
}

export const createBlog = async (payload) => {
  const blog = await request('/blogs', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
  return withClientId(blog)
}

export const updateBlog = async (id, payload) => {
  const blog = await request(`/blogs/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  })
  return withClientId(blog)
}

export const deleteBlog = (id) =>
  request(`/blogs/${id}`, {
    method: 'DELETE',
  })

export const getQueries = async () => {
  const queries = await request('/queries')
  return queries.map(withClientId)
}

export const updateQuery = async (id, payload) => {
  const query = await request(`/queries/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  })
  return withClientId(query)
}

export const getAnalyticsOverview = () => request('/analytics/overview')

export const trackAnalyticsEvent = (payload) =>
  request('/analytics/track', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
