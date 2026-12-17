export function login(payload) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (payload.username === 'admin' && payload.password === '123456') {
        resolve({
          token: `mock-token-${Date.now()}`,
          username: payload.username
        })
        return
      }

      reject(new Error('用户名或密码错误'))
    }, 600)
  })
}
