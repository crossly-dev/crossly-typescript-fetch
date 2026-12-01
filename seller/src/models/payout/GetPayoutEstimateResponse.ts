import { exists, mapValues } from '../../runtime.ts';
import {
  ListPayoutCompareItem,
  ListPayoutCompareItemFromJSON,
  ListPayoutCompareItemFromJSONTyped,
  ListPayoutCompareItemToJSON,
} from './ListPayoutCompareItem.ts';

export interface GetPayoutEstimateResponse {
  data: ListPayoutCompareItem;
}

export function GetPayoutEstimateResponseFromJSON(json: any): GetPayoutEstimateResponse {
  return GetPayoutEstimateResponseFromJSONTyped(json, false);
}

export function GetPayoutEstimateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPayoutEstimateResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListPayoutCompareItemFromJSON(json['data']),
  };
}

export function GetPayoutEstimateResponseToJSON(value?: GetPayoutEstimateResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListPayoutCompareItemToJSON(value.data),
  };
}

