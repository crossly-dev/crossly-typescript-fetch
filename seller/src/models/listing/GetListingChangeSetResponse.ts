import { exists, mapValues } from '../../runtime.ts';
import {
  GetListingChangeSetResponseData,
  GetListingChangeSetResponseDataFromJSON,
  GetListingChangeSetResponseDataFromJSONTyped,
  GetListingChangeSetResponseDataToJSON,
} from './GetListingChangeSetResponseData.ts';

export interface GetListingChangeSetResponse {
  data: GetListingChangeSetResponseData;
}

export function GetListingChangeSetResponseFromJSON(json: any): GetListingChangeSetResponse {
  return GetListingChangeSetResponseFromJSONTyped(json, false);
}

export function GetListingChangeSetResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetListingChangeSetResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetListingChangeSetResponseDataFromJSON(json['data']),
  };
}

export function GetListingChangeSetResponseToJSON(value?: GetListingChangeSetResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetListingChangeSetResponseDataToJSON(value.data),
  };
}

