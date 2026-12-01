import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateListingDefaultResponseData,
  UpdateListingDefaultResponseDataFromJSON,
  UpdateListingDefaultResponseDataFromJSONTyped,
  UpdateListingDefaultResponseDataToJSON,
} from './UpdateListingDefaultResponseData.ts';

export interface UpdateListingDefaultResponse {
  data: UpdateListingDefaultResponseData;
}

export function UpdateListingDefaultResponseFromJSON(json: any): UpdateListingDefaultResponse {
  return UpdateListingDefaultResponseFromJSONTyped(json, false);
}

export function UpdateListingDefaultResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateListingDefaultResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateListingDefaultResponseDataFromJSON(json['data']),
  };
}

export function UpdateListingDefaultResponseToJSON(value?: UpdateListingDefaultResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateListingDefaultResponseDataToJSON(value.data),
  };
}

