import { exists, mapValues } from '../../runtime.ts';
import {
  GetCreatorCardSetProgressResponseData,
  GetCreatorCardSetProgressResponseDataFromJSON,
  GetCreatorCardSetProgressResponseDataFromJSONTyped,
  GetCreatorCardSetProgressResponseDataToJSON,
} from './GetCreatorCardSetProgressResponseData.ts';

export interface GetCreatorCardSetProgressResponse {
  data: GetCreatorCardSetProgressResponseData;
}

export function GetCreatorCardSetProgressResponseFromJSON(json: any): GetCreatorCardSetProgressResponse {
  return GetCreatorCardSetProgressResponseFromJSONTyped(json, false);
}

export function GetCreatorCardSetProgressResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCardSetProgressResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetCreatorCardSetProgressResponseDataFromJSON(json['data']),
  };
}

export function GetCreatorCardSetProgressResponseToJSON(value?: GetCreatorCardSetProgressResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetCreatorCardSetProgressResponseDataToJSON(value.data),
  };
}

