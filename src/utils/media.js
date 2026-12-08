export const unsplash = (id, width = 800, height) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=${width}${height ? `&h=${height}` : ''}`

export const square = (id, size) => unsplash(id, size, size)

export const pexels = (id, width = 800) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`
