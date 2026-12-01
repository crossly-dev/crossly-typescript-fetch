import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerCreationResponseData,
  GetBuyerCreationResponseDataFromJSON,
  GetBuyerCreationResponseDataFromJSONTyped,
  GetBuyerCreationResponseDataToJSON,
} from './GetBuyerCreationResponseData.ts';

export interface GetBuyerCreationResponse {
  data: GetBuyerCreationResponseData;
}

export function GetBuyerCreationResponseFromJSON(json: any): GetBuyerCreationResponse {
  return GetBuyerCreationResponseFromJSONTyped(json, false);
}

export function GetBuyerCreationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCreationResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBuyerCreationResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerCreationResponseToJSON(value?: GetBuyerCreationResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerCreationResponseDataToJSON(value.data),
  };
}

