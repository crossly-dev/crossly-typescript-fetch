import { exists, mapValues } from '../../runtime.ts';
import {
  GetCreatorCollectionPerkResponseData,
  GetCreatorCollectionPerkResponseDataFromJSON,
  GetCreatorCollectionPerkResponseDataFromJSONTyped,
  GetCreatorCollectionPerkResponseDataToJSON,
} from './GetCreatorCollectionPerkResponseData.ts';

export interface GetCreatorCollectionPerkResponse {
  data: GetCreatorCollectionPerkResponseData;
}

export function GetCreatorCollectionPerkResponseFromJSON(json: any): GetCreatorCollectionPerkResponse {
  return GetCreatorCollectionPerkResponseFromJSONTyped(json, false);
}

export function GetCreatorCollectionPerkResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCollectionPerkResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetCreatorCollectionPerkResponseDataFromJSON(json['data']),
  };
}

export function GetCreatorCollectionPerkResponseToJSON(value?: GetCreatorCollectionPerkResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetCreatorCollectionPerkResponseDataToJSON(value.data),
  };
}

