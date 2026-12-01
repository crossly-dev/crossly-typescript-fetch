import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperienceSplitResponseData,
  GetWorldExperienceSplitResponseDataFromJSON,
  GetWorldExperienceSplitResponseDataFromJSONTyped,
  GetWorldExperienceSplitResponseDataToJSON,
} from './GetWorldExperienceSplitResponseData.ts';

export interface GetWorldExperienceSplitResponse {
  data: GetWorldExperienceSplitResponseData;
}

export function GetWorldExperienceSplitResponseFromJSON(json: any): GetWorldExperienceSplitResponse {
  return GetWorldExperienceSplitResponseFromJSONTyped(json, false);
}

export function GetWorldExperienceSplitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceSplitResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldExperienceSplitResponseDataFromJSON(json['data']),
  };
}

export function GetWorldExperienceSplitResponseToJSON(value?: GetWorldExperienceSplitResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldExperienceSplitResponseDataToJSON(value.data),
  };
}

