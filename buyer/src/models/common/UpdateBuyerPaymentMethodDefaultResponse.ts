import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateBuyerPaymentMethodDefaultResponseData,
  UpdateBuyerPaymentMethodDefaultResponseDataFromJSON,
  UpdateBuyerPaymentMethodDefaultResponseDataFromJSONTyped,
  UpdateBuyerPaymentMethodDefaultResponseDataToJSON,
} from './UpdateBuyerPaymentMethodDefaultResponseData.ts';

export interface UpdateBuyerPaymentMethodDefaultResponse {
  data: UpdateBuyerPaymentMethodDefaultResponseData;
}

export function UpdateBuyerPaymentMethodDefaultResponseFromJSON(json: any): UpdateBuyerPaymentMethodDefaultResponse {
  return UpdateBuyerPaymentMethodDefaultResponseFromJSONTyped(json, false);
}

export function UpdateBuyerPaymentMethodDefaultResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerPaymentMethodDefaultResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateBuyerPaymentMethodDefaultResponseDataFromJSON(json['data']),
  };
}

export function UpdateBuyerPaymentMethodDefaultResponseToJSON(value?: UpdateBuyerPaymentMethodDefaultResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateBuyerPaymentMethodDefaultResponseDataToJSON(value.data),
  };
}

