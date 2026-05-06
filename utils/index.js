/**
 * 公共工具模块入口
 * @module utils
 */

const { request, get, post, setConfig } = require('./request')
const storage = require('./storage')
const util = require('./util')

module.exports = {
  request,
  get,
  post,
  setConfig,
  storage,
  ...util
}
