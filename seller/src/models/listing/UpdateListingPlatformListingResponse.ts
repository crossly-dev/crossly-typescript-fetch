import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateListingPlatformListingResponseData,
  UpdateListingPlatformListingResponseDataFromJSON,
  UpdateListingPlatformListingResponseDataFromJSONTyped,
  UpdateListingPlatformListingResponseDataToJSON,
} from './UpdateListingPlatformListingResponseData.ts';

export interface UpdateListingPlatformListingResponse {
  data: UpdateListingPlatformListingResponseData;
}

export function UpdateListingPlatformListingResponseFromJSON(json: any): UpdateListingPlatformListingResponse {
  return UpdateListingPlatformListingResponseFromJSONTyped(json, false);
}

export function UpdateListingPlatformListingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateListingPlatformListingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateListingPlatformListingResponseDataFromJSON(json['data']),
  };
}

export function UpdateListingPlatformListingResponseToJSON(value?: UpdateListingPlatformListingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateListingPlatformListingResponseDataToJSON(value.data),
  };
}

