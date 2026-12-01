import { exists, mapValues } from '../../runtime.ts';
import {
  GetBrandingBrandTermResponseData,
  GetBrandingBrandTermResponseDataFromJSON,
  GetBrandingBrandTermResponseDataFromJSONTyped,
  GetBrandingBrandTermResponseDataToJSON,
} from './GetBrandingBrandTermResponseData.ts';

export interface GetBrandingBrandTermResponse {
  data: GetBrandingBrandTermResponseData;
}

export function GetBrandingBrandTermResponseFromJSON(json: any): GetBrandingBrandTermResponse {
  return GetBrandingBrandTermResponseFromJSONTyped(json, false);
}

export function GetBrandingBrandTermResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBrandingBrandTermResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBrandingBrandTermResponseDataFromJSON(json['data']),
  };
}

export function GetBrandingBrandTermResponseToJSON(value?: GetBrandingBrandTermResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBrandingBrandTermResponseDataToJSON(value.data),
  };
}

