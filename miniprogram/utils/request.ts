export interface RequestOptions<T = unknown> {
  url: string;
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  data?: T;
  header?: Record<string, string>;
}

export interface ApiResponse<T> {
  code: number;
  message: string;
  data: T;
}

export const API_BASE_URL = 'https://api.example.com/qiushi-ai';

/**
 * 统一后端请求入口。
 *
 * 当前 Demo 全部使用本地 mock 数据；该方法用于后续替换真实接口时保持调用层稳定。
 */
export const request = <T = unknown, D = unknown>(options: RequestOptions<D>): Promise<ApiResponse<T>> => {
  return new Promise((resolve, reject) => {
    wx.request({
      url: `${API_BASE_URL}${options.url}`,
      method: options.method || 'GET',
      data: options.data,
      header: {
        'content-type': 'application/json',
        ...(options.header || {})
      },
      success: (res) => {
        resolve(res.data as ApiResponse<T>);
      },
      fail: (error) => {
        reject(error);
      }
    });
  });
};
