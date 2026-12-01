import { exists, mapValues } from '../../runtime.ts';
import {
  GetListingPlatformRecloneResponseData,
  GetListingPlatformRecloneResponseDataFromJSON,
  GetListingPlatformRecloneResponseDataFromJSONTyped,
  GetListingPlatformRecloneResponseDataToJSON,
} from './GetListingPlatformRecloneResponseData.ts';

export interface GetListingPlatformRecloneResponse {
  data?: GetListingPlatformRecloneResponseData | null;
}

export function GetListingPlatformRecloneResponseFromJSON(json: any): GetListingPlatformRecloneResponse {
  return GetListingPlatformRecloneResponseFromJSONTyped(json, false);
}

export function GetListingPlatformRecloneResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetListingPlatformRecloneResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': !exists(json, 'data') ? undefined : GetListingPlatformRecloneResponseDataFromJSON(json['data']),
  };
}

export function GetListingPlatformRecloneResponseToJSON(value?: GetListingPlatformRecloneResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetListingPlatformRecloneResponseDataToJSON(value.data),
  };
}

