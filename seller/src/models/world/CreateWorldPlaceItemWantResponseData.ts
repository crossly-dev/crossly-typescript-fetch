import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldPlaceItemWantResponseData {
  wanted: boolean;
}

export function CreateWorldPlaceItemWantResponseDataFromJSON(json: any): CreateWorldPlaceItemWantResponseData {
  return CreateWorldPlaceItemWantResponseDataFromJSONTyped(json, false);
}

export function CreateWorldPlaceItemWantResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPlaceItemWantResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'wanted': json['wanted'],
  };
}

export function CreateWorldPlaceItemWantResponseDataToJSON(value?: CreateWorldPlaceItemWantResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'wanted': value.wanted,
  };
}

