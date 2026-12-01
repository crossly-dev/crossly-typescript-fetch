import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerCreatorResponseData,
  GetBuyerCreatorResponseDataFromJSON,
  GetBuyerCreatorResponseDataFromJSONTyped,
  GetBuyerCreatorResponseDataToJSON,
} from './GetBuyerCreatorResponseData.ts';

export interface GetBuyerCreatorResponse {
  data: GetBuyerCreatorResponseData;
}

export function GetBuyerCreatorResponseFromJSON(json: any): GetBuyerCreatorResponse {
  return GetBuyerCreatorResponseFromJSONTyped(json, false);
}

export function GetBuyerCreatorResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCreatorResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBuyerCreatorResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerCreatorResponseToJSON(value?: GetBuyerCreatorResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerCreatorResponseDataToJSON(value.data),
  };
}

