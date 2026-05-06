/**
 * 网络请求封装
 * @module request
 */

const BASE_URL = '' // 可通过 setConfig 配置

/**
 * 请求配置
 * @typedef {Object} RequestConfig
 * @property {string} url - 请求地址
 * @property {string} [method='GET'] - 请��方法
 * @property {Object} [data] - 请求数据
 * @property {Object} [header] - 请求头
 * @property {boolean} [showLoading=true] - 是否显示加载提示
 * @property {string} [loadingText='加载中'] - 加载提示文字
 * @property {boolean} [showError=true] - 是否显示错误提示
 */

/**
 * 封装的请求方法
 * @param {RequestConfig} options - 请求配置
 * @returns {Promise<any>} 请求结果
 * @throws {Error} 请求失败时抛出错误
 */
function request(options) {
  const {
    url,
    method = 'GET',
    data,
    header = {},
    showLoading = true,
    loadingText = '加载中',
    showError = true
  } = options

  if (showLoading) {
    wx.showLoading({ title: loadingText, mask: true })
  }

  return new Promise((resolve, reject) => {
    wx.request({
      url: BASE_URL + url,
      method,
      data,
      header: {
        'Content-Type': 'application/json',
        ...header
      },
      success(res) {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(res.data)
        } else {
          const error = new Error(res.data.message || '请求失败')
          error.code = res.statusCode
          error.data = res.data
          reject(error)
        }
      },
      fail(err) {
        reject(err)
      },
      complete() {
        if (showLoading) {
          wx.hideLoading()
        }
      }
    })
  }).catch(err => {
    if (showError) {
      wx.showToast({
        title: err.message || '网络错误',
        icon: 'none'
      })
    }
    throw err
  })
}

/**
 * GET 请求
 * @param {string} url - 请求地址
 * @param {Object} [data] - 请求参数
 * @param {RequestConfig} [options] - 其他配置
 * @returns {Promise<any>} 请求结果
 */
function get(url, data, options = {}) {
  return request({ url, method: 'GET', data, ...options })
}

/**
 * POST 请求
 * @param {string} url - 请求地址
 * @param {Object} [data] - 请求数据
 * @param {RequestConfig} [options] - 其他配置
 * @returns {Promise<any>} 请求结果
 */
function post(url, data, options = {}) {
  return request({ url, method: 'POST', data, ...options })
}

/**
 * 设置全局配置
 * @param {Object} config - 配置项
 * @param {string} [config.baseUrl] - 基础地址
 */
function setConfig(config) {
  if (config.baseUrl !== undefined) {
    // BASE_URL 需要在外部可访问，这里用模块级变量
    globalThis.__HALO_MP_BASE_URL__ = config.baseUrl
  }
}

module.exports = {
  request,
  get,
  post,
  setConfig
}