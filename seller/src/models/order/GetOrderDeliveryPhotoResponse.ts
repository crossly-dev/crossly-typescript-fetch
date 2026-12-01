import { exists, mapValues } from '../../runtime.ts';
import {
  GetOrderDeliveryPhotoResponseData,
  GetOrderDeliveryPhotoResponseDataFromJSON,
  GetOrderDeliveryPhotoResponseDataFromJSONTyped,
  GetOrderDeliveryPhotoResponseDataToJSON,
} from './GetOrderDeliveryPhotoResponseData.ts';

export interface GetOrderDeliveryPhotoResponse {
  data: GetOrderDeliveryPhotoResponseData;
}

export function GetOrderDeliveryPhotoResponseFromJSON(json: any): GetOrderDeliveryPhotoResponse {
  return GetOrderDeliveryPhotoResponseFromJSONTyped(json, false);
}

export function GetOrderDeliveryPhotoResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderDeliveryPhotoResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetOrderDeliveryPhotoResponseDataFromJSON(json['data']),
  };
}

export function GetOrderDeliveryPhotoResponseToJSON(value?: GetOrderDeliveryPhotoResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetOrderDeliveryPhotoResponseDataToJSON(value.data),
  };
}

