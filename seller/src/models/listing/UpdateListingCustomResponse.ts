import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateListingCustomResponseData,
  UpdateListingCustomResponseDataFromJSON,
  UpdateListingCustomResponseDataFromJSONTyped,
  UpdateListingCustomResponseDataToJSON,
} from './UpdateListingCustomResponseData.ts';

export interface UpdateListingCustomResponse {
  data: UpdateListingCustomResponseData;
}

export function UpdateListingCustomResponseFromJSON(json: any): UpdateListingCustomResponse {
  return UpdateListingCustomResponseFromJSONTyped(json, false);
}

export function UpdateListingCustomResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateListingCustomResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateListingCustomResponseDataFromJSON(json['data']),
  };
}

export function UpdateListingCustomResponseToJSON(value?: UpdateListingCustomResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateListingCustomResponseDataToJSON(value.data),
  };
}

