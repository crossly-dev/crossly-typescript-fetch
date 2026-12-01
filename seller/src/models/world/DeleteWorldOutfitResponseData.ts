import { exists, mapValues } from '../../runtime.ts';
export interface DeleteWorldOutfitResponseData {
  deleted: boolean;
}

export function DeleteWorldOutfitResponseDataFromJSON(json: any): DeleteWorldOutfitResponseData {
  return DeleteWorldOutfitResponseDataFromJSONTyped(json, false);
}

export function DeleteWorldOutfitResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldOutfitResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'deleted': json['deleted'],
  };
}

export function DeleteWorldOutfitResponseDataToJSON(value?: DeleteWorldOutfitResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'deleted': value.deleted,
  };
}

