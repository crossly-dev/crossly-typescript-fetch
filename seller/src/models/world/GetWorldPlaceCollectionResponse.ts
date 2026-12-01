import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldPlaceCollectionResponseData,
  GetWorldPlaceCollectionResponseDataFromJSON,
  GetWorldPlaceCollectionResponseDataFromJSONTyped,
  GetWorldPlaceCollectionResponseDataToJSON,
} from './GetWorldPlaceCollectionResponseData.ts';

export interface GetWorldPlaceCollectionResponse {
  data: GetWorldPlaceCollectionResponseData;
}

export function GetWorldPlaceCollectionResponseFromJSON(json: any): GetWorldPlaceCollectionResponse {
  return GetWorldPlaceCollectionResponseFromJSONTyped(json, false);
}

export function GetWorldPlaceCollectionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPlaceCollectionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldPlaceCollectionResponseDataFromJSON(json['data']),
  };
}

export function GetWorldPlaceCollectionResponseToJSON(value?: GetWorldPlaceCollectionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldPlaceCollectionResponseDataToJSON(value.data),
  };
}

