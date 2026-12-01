import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateWorldListingHoldersOnlyResponseData,
  UpdateWorldListingHoldersOnlyResponseDataFromJSON,
  UpdateWorldListingHoldersOnlyResponseDataFromJSONTyped,
  UpdateWorldListingHoldersOnlyResponseDataToJSON,
} from './UpdateWorldListingHoldersOnlyResponseData.ts';

export interface UpdateWorldListingHoldersOnlyResponse {
  data: UpdateWorldListingHoldersOnlyResponseData;
}

export function UpdateWorldListingHoldersOnlyResponseFromJSON(json: any): UpdateWorldListingHoldersOnlyResponse {
  return UpdateWorldListingHoldersOnlyResponseFromJSONTyped(json, false);
}

export function UpdateWorldListingHoldersOnlyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldListingHoldersOnlyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateWorldListingHoldersOnlyResponseDataFromJSON(json['data']),
  };
}

export function UpdateWorldListingHoldersOnlyResponseToJSON(value?: UpdateWorldListingHoldersOnlyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateWorldListingHoldersOnlyResponseDataToJSON(value.data),
  };
}

