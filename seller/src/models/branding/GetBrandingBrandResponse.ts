import { exists, mapValues } from '../../runtime.ts';
import {
  GetBrandingBrandResponseData,
  GetBrandingBrandResponseDataFromJSON,
  GetBrandingBrandResponseDataFromJSONTyped,
  GetBrandingBrandResponseDataToJSON,
} from './GetBrandingBrandResponseData.ts';

export interface GetBrandingBrandResponse {
  data: GetBrandingBrandResponseData;
}

export function GetBrandingBrandResponseFromJSON(json: any): GetBrandingBrandResponse {
  return GetBrandingBrandResponseFromJSONTyped(json, false);
}

export function GetBrandingBrandResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBrandingBrandResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBrandingBrandResponseDataFromJSON(json['data']),
  };
}

export function GetBrandingBrandResponseToJSON(value?: GetBrandingBrandResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBrandingBrandResponseDataToJSON(value.data),
  };
}

