/**
 * 页面公共 Behavior
 * 提供通用的生命周期和状态管理
 * @module behaviors/page-behavior
 */

module.exports = Behavior({
  properties: {
    // 页面加载状态
    loading: {
      type: Boolean,
      value: false
    },
    // 页面错误信息
    error: {
      type: String,
      value: ''
    }
  },

  data: {
    _pageReady: false
  },

  lifetimes: {
    attached() {
      // 页面附加时的通用逻辑
      console.log('[page-behavior] attached')
    },

    ready() {
      this.setData({ _pageReady: true })
      console.log('[page-behavior] ready')
    }
  },

  methods: {
    /**
     * 显示加载状态
     * @param {string} [title='加载中'] - 加载提示文字
     */
    showLoading(title = '加载中') {
      this.setData({ loading: true })
      wx.showLoading({ title, mask: true })
    },

    /**
     * 隐藏加载状态
     */
    hideLoading() {
      this.setData({ loading: false })
      wx.hideLoading()
    },

    /**
     * 显示错误信息
     * @param {string} message - 错误信息
     */
    showError(message) {
      this.setData({ error: message })
      wx.showToast({
        title: message,
        icon: 'none',
        duration: 2000
      })
    },

    /**
     * 清除错误信息
     */
    clearError() {
      this.setData({ error: '' })
    },

    /**
     * 下拉刷新处理（需在页面 json 中启用 enablePullDownRefresh）
     */
    onPullDownRefresh() {
      // 子类可覆盖此方法
      console.log('[page-behavior] onPullDownRefresh')
    },

    /**
     * 触底加载更多（需在页面 json 中配置 onReachBottomDistance）
     */
    onReachBottom() {
      // 子类可覆盖此方法
      console.log('[page-behavior] onReachBottom')
    }
  }
})
