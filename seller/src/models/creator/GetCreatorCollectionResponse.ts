import { exists, mapValues } from '../../runtime.ts';
import {
  GetCreatorCollectionResponseData,
  GetCreatorCollectionResponseDataFromJSON,
  GetCreatorCollectionResponseDataFromJSONTyped,
  GetCreatorCollectionResponseDataToJSON,
} from './GetCreatorCollectionResponseData.ts';

export interface GetCreatorCollectionResponse {
  data: GetCreatorCollectionResponseData;
}

export function GetCreatorCollectionResponseFromJSON(json: any): GetCreatorCollectionResponse {
  return GetCreatorCollectionResponseFromJSONTyped(json, false);
}

export function GetCreatorCollectionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCollectionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetCreatorCollectionResponseDataFromJSON(json['data']),
  };
}

export function GetCreatorCollectionResponseToJSON(value?: GetCreatorCollectionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetCreatorCollectionResponseDataToJSON(value.data),
  };
}

