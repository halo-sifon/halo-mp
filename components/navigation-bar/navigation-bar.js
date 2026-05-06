/**
 * 自定义导航栏组件
 * 适配 iOS/Android 刘海屏和胶囊按钮
 * @module components/navigation-bar
 */

Component({
  options: {
    multipleSlots: true
  },

  /**
   * 组件属性
   */
  properties: {
    /** 扩展样式类 */
    extClass: {
      type: String,
      value: ''
    },
    /** 标题文字 */
    title: {
      type: String,
      value: ''
    },
    /** 背景色 */
    background: {
      type: String,
      value: ''
    },
    /** 文字颜色 */
    color: {
      type: String,
      value: ''
    },
    /** 是否显示返回按钮 */
    back: {
      type: Boolean,
      value: true
    },
    /** 是否显示加载状态 */
    loading: {
      type: Boolean,
      value: false
    },
    /** 是否显示首页按钮 */
    homeButton: {
      type: Boolean,
      value: false
    },
    /** 是否启用动画 */
    animated: {
      type: Boolean,
      value: true
    },
    /** 是否显示导航栏 */
    show: {
      type: Boolean,
      value: true,
      observer: '_showChange'
    },
    /** 返回的页面深度 */
    delta: {
      type: Number,
      value: 1
    }
  },

  data: {
    displayStyle: '',
    ios: false,
    innerPaddingRight: '',
    leftWidth: '',
    safeAreaTop: ''
  },

  lifetimes: {
    attached() {
      const rect = wx.getMenuButtonBoundingClientRect()
      wx.getSystemInfo({
        success: (res) => {
          const isAndroid = res.platform === 'android'
          const isDevtools = res.platform === 'devtools'
          this.setData({
            ios: !isAndroid,
            innerPaddingRight: `padding-right: ${res.windowWidth - rect.left}px`,
            leftWidth: `width: ${res.windowWidth - rect.left}px`,
            safeAreaTop: isDevtools || isAndroid
              ? `height: calc(var(--height) + ${res.safeArea.top}px); padding-top: ${res.safeArea.top}px`
              : ''
          })
        }
      })
    }
  },

  methods: {
    /**
     * 显示状态变化处理
     * @param {boolean} show - 是否显示
     */
    _showChange(show) {
      const animated = this.data.animated
      let displayStyle = ''
      if (animated) {
        displayStyle = `opacity: ${show ? '1' : '0'};transition:opacity 0.5s;`
      } else {
        displayStyle = `display: ${show ? '' : 'none'}`
      }
      this.setData({ displayStyle })
    },

    /**
     * 返回上一页
     */
    back() {
      const data = this.data
      if (data.delta) {
        wx.navigateBack({ delta: data.delta })
      }
      this.triggerEvent('back', { delta: data.delta }, {})
    },

    /**
     * 返回首页
     */
    home() {
      wx.reLaunch({ url: '/pages/index/index' })
      this.triggerEvent('home', {}, {})
    }
  }
})
