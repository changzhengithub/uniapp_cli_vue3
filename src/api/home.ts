/**
 * @desc: 首页接口
 * @author: cxx
 */

import request from '@/utils/request'

type dataOptions = UniNamespace.RequestOptions['data']

// 获取列表
export function homeListApi(data: dataOptions) {
  return request({
    url: '/home/page',
    method: 'GET',
    data
  })
}

// 获取详情
export function detailApi(data: dataOptions) {
  return request({
    url: '/home/detail',
    method: 'GET',
    data
  })
}