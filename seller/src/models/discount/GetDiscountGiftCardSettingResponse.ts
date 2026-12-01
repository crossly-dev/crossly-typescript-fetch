import { exists, mapValues } from '../../runtime.ts';
import {
  GetDiscountGiftCardSettingResponseData,
  GetDiscountGiftCardSettingResponseDataFromJSON,
  GetDiscountGiftCardSettingResponseDataFromJSONTyped,
  GetDiscountGiftCardSettingResponseDataToJSON,
} from './GetDiscountGiftCardSettingResponseData.ts';

export interface GetDiscountGiftCardSettingResponse {
  data: GetDiscountGiftCardSettingResponseData;
}

export function GetDiscountGiftCardSettingResponseFromJSON(json: any): GetDiscountGiftCardSettingResponse {
  return GetDiscountGiftCardSettingResponseFromJSONTyped(json, false);
}

export function GetDiscountGiftCardSettingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDiscountGiftCardSettingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetDiscountGiftCardSettingResponseDataFromJSON(json['data']),
  };
}

export function GetDiscountGiftCardSettingResponseToJSON(value?: GetDiscountGiftCardSettingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetDiscountGiftCardSettingResponseDataToJSON(value.data),
  };
}

