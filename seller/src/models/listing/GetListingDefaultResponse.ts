import { exists, mapValues } from '../../runtime.ts';
import {
  GetListingDefaultResponseData,
  GetListingDefaultResponseDataFromJSON,
  GetListingDefaultResponseDataFromJSONTyped,
  GetListingDefaultResponseDataToJSON,
} from './GetListingDefaultResponseData.ts';

export interface GetListingDefaultResponse {
  data: GetListingDefaultResponseData;
}

export function GetListingDefaultResponseFromJSON(json: any): GetListingDefaultResponse {
  return GetListingDefaultResponseFromJSONTyped(json, false);
}

export function GetListingDefaultResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetListingDefaultResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetListingDefaultResponseDataFromJSON(json['data']),
  };
}

export function GetListingDefaultResponseToJSON(value?: GetListingDefaultResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetListingDefaultResponseDataToJSON(value.data),
  };
}

