import { exists, mapValues } from '../../runtime.ts';
export interface DeleteWorldPlaceBanResponseData {
  unbanned: boolean;
}

export function DeleteWorldPlaceBanResponseDataFromJSON(json: any): DeleteWorldPlaceBanResponseData {
  return DeleteWorldPlaceBanResponseDataFromJSONTyped(json, false);
}

export function DeleteWorldPlaceBanResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldPlaceBanResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'unbanned': json['unbanned'],
  };
}

export function DeleteWorldPlaceBanResponseDataToJSON(value?: DeleteWorldPlaceBanResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'unbanned': value.unbanned,
  };
}

