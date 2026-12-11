import request from '@/utils/request'

export function fetchPosts(params = {}) {
  return request.get('/posts', { params })
}

export function fetchPost(id) {
  return request.get(`/posts/${id}`)
}
