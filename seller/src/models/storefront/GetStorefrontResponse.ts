import { exists, mapValues } from '../../runtime.ts';
import {
  GetStorefrontResponseData,
  GetStorefrontResponseDataFromJSON,
  GetStorefrontResponseDataFromJSONTyped,
  GetStorefrontResponseDataToJSON,
} from './GetStorefrontResponseData.ts';

export interface GetStorefrontResponse {
  data: GetStorefrontResponseData;
}

export function GetStorefrontResponseFromJSON(json: any): GetStorefrontResponse {
  return GetStorefrontResponseFromJSONTyped(json, false);
}

export function GetStorefrontResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetStorefrontResponseDataFromJSON(json['data']),
  };
}

export function GetStorefrontResponseToJSON(value?: GetStorefrontResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetStorefrontResponseDataToJSON(value.data),
  };
}

