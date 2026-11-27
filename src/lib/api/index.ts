export * from './keys';
export * from './storeApi';
export * from './productApi';
export * from './orderApi';
export * from './reportApi';
export * from './sellerApi';

import * as storeApi from './storeApi';
import * as productApi from './productApi';
import * as orderApi from './orderApi';
import * as reportApi from './reportApi';
import * as sellerApi from './sellerApi';

export const api = {
  ...storeApi,
  ...productApi,
  ...orderApi,
  ...reportApi,
  ...sellerApi,
};
