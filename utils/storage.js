/**
 * 本地存储封装
 * @module storage
 */

/**
 * 存储数据到本地
 * @param {string} key - 存储键名
 * @param {any} value - 存储值，自动序列化
 */
function set(key, value) {
  try {
    wx.setStorageSync(key, JSON.stringify(value))
  } catch (e) {
    console.error('storage.set error:', e)
  }
}

/**
 * 从本地读取数据
 * @param {string} key - 存储键名
 * @param {any} [defaultValue] - 默认值
 * @returns {any} 存储的值，自动反序列化
 */
function get(key, defaultValue = null) {
  try {
    const value = wx.getStorageSync(key)
    if (value === '' || value === null || value === undefined) {
      return defaultValue
    }
    return JSON.parse(value)
  } catch (e) {
    console.error('storage.get error:', e)
    return defaultValue
  }
}

/**
 * 删除本地存储数据
 * @param {string} key - 存储键名
 */
function remove(key) {
  try {
    wx.removeStorageSync(key)
  } catch (e) {
    console.error('storage.remove error:', e)
  }
}

/**
 * 清空所有本地存储
 */
function clear() {
  try {
    wx.clearStorageSync()
  } catch (e) {
    console.error('storage.clear error:', e)
  }
}

/**
 * 获取存储信息
 * @returns {Object} 存储信息，包含 keys, currentSize, limitSize
 */
function info() {
  try {
    return wx.getStorageInfoSync()
  } catch (e) {
    console.error('storage.info error:', e)
    return { keys: [], currentSize: 0, limitSize: 0 }
  }
}

module.exports = {
  set,
  get,
  remove,
  clear,
  info
}
