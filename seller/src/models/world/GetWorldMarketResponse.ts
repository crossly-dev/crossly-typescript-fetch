import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldMarketResponseData,
  GetWorldMarketResponseDataFromJSON,
  GetWorldMarketResponseDataFromJSONTyped,
  GetWorldMarketResponseDataToJSON,
} from './GetWorldMarketResponseData.ts';

export interface GetWorldMarketResponse {
  data: GetWorldMarketResponseData;
}

export function GetWorldMarketResponseFromJSON(json: any): GetWorldMarketResponse {
  return GetWorldMarketResponseFromJSONTyped(json, false);
}

export function GetWorldMarketResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldMarketResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldMarketResponseDataFromJSON(json['data']),
  };
}

export function GetWorldMarketResponseToJSON(value?: GetWorldMarketResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldMarketResponseDataToJSON(value.data),
  };
}

