import { exists, mapValues } from '../../runtime.ts';
export interface DeleteBuyerTryOnResponseData {
  deleted: number;
}

export function DeleteBuyerTryOnResponseDataFromJSON(json: any): DeleteBuyerTryOnResponseData {
  return DeleteBuyerTryOnResponseDataFromJSONTyped(json, false);
}

export function DeleteBuyerTryOnResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteBuyerTryOnResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'deleted': json['deleted'],
  };
}

export function DeleteBuyerTryOnResponseDataToJSON(value?: DeleteBuyerTryOnResponseData | null): any {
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

