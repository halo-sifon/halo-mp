# halo-mp

微信小程序公共组件和工具库。

## 安装

### Git Submodule

```bash
# 在小程序项目根目录执行
git submodule add <仓库地址> halo-mp

# 如果项目已有 halo-mp 目录，先删除或移动
# git rm -r --cached halo-mp && rm -rf halo-mp
# git submodule add <仓库地址> halo-mp
```

### 更新

```bash
# 更新到最新版本
git submodule update --remote halo-mp

# 或者在 halo-mp 目录内
cd halo-mp && git pull origin main
```

## 目录结构

```
halo-mp/
├── components/         # 公共组件
│   ├── navigation-bar/ # 自定义导航栏
│   ├── loading/        # 加载状态组件
│   └── empty/          # 空状态组件
├── utils/              # 公共工具函数
│   ├── request.js      # 网络请求封装
│   ├── storage.js      # 本地存储封装
│   └── util.js         # 通用工具函数（formatDate、debounce、throttle 等）
├── behaviors/          # 公共 behaviors
│   └── page-behavior.js # 页面通用 behavior
└── package.json
```

## 使用方法

### 引入组件

在页面或组件的 `.json` 文件中引入：

```json
{
  "usingComponents": {
    "navigation-bar": "/halo-mp/components/navigation-bar/navigation-bar",
    "loading": "/halo-mp/components/loading/loading",
    "empty": "/halo-mp/components/empty/empty"
  }
}
```

### 使用工具函数

```js
// 网络请求
const { get, post } = require('/halo-mp/utils/request')

// 本地存储
const storage = require('/halo-mp/utils/storage')
storage.set('key', { data: 'value' })
const data = storage.get('key')

// 通用工具
const { formatDate, debounce, throttle, deepClone, isEmpty } = require('/halo-mp/utils/util')
```

### 使用 Behavior

```js
const pageBehavior = require('/halo-mp/behaviors/page-behavior')

Component({
  behaviors: [pageBehavior],

  methods: {
    fetchData() {
      this.showLoading('加载中')
      // 请求数据...
      this.hideLoading()
    },

    onPullDownRefresh() {
      // 下拉刷新逻辑
      this.fetchData()
    }
  }
})
```

## API 文档

### utils/request

| 方法 | 参数 | 说明 |
|------|------|------|
| `request(options)` | url, method, data, header, showLoading, loadingText, showError | 通用请求方法 |
| `get(url, data, options)` | - | GET 请求 |
| `post(url, data, options)` | - | POST 请求 |
| `setConfig(config)` | baseUrl | 设置全局配置 |

### utils/storage

| 方法 | 参数 | 说明 |
|------|------|------|
| `set(key, value)` | - | 存储数据（自动序列化） |
| `get(key, defaultValue)` | - | 读取数据（自动反序列化） |
| `remove(key)` | - | 删除数据 |
| `clear()` | - | 清空所有存储 |
| `info()` | - | 获取存储信息 |

### utils/util

| 方法 | 参数 | 说明 |
|------|------|------|
| `formatDate(date, format)` | date, format='YYYY-MM-DD HH:mm:ss' | 格式化日期 |
| `formatTime(date)` | date | 格式化时间（兼容旧版） |
| `debounce(fn, delay)` | fn, delay=300 | 防抖函数 |
| `throttle(fn, interval)` | fn, interval=300 | 节流函数 |
| `deepClone(obj)` | - | 深拷贝 |
| `isEmpty(value)` | - | 判断是否为空值 |
