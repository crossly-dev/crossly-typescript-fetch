import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateDeveloperAppListingResponseData,
  UpdateDeveloperAppListingResponseDataFromJSON,
  UpdateDeveloperAppListingResponseDataFromJSONTyped,
  UpdateDeveloperAppListingResponseDataToJSON,
} from './UpdateDeveloperAppListingResponseData.ts';

export interface UpdateDeveloperAppListingResponse {
  data: UpdateDeveloperAppListingResponseData;
}

export function UpdateDeveloperAppListingResponseFromJSON(json: any): UpdateDeveloperAppListingResponse {
  return UpdateDeveloperAppListingResponseFromJSONTyped(json, false);
}

export function UpdateDeveloperAppListingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateDeveloperAppListingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateDeveloperAppListingResponseDataFromJSON(json['data']),
  };
}

export function UpdateDeveloperAppListingResponseToJSON(value?: UpdateDeveloperAppListingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateDeveloperAppListingResponseDataToJSON(value.data),
  };
}

