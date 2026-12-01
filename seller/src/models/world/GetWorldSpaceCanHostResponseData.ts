import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldSpaceCanHostResponseData {
  seller: boolean;
  hosted: number;
  max: number;
}

export function GetWorldSpaceCanHostResponseDataFromJSON(json: any): GetWorldSpaceCanHostResponseData {
  return GetWorldSpaceCanHostResponseDataFromJSONTyped(json, false);
}

export function GetWorldSpaceCanHostResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldSpaceCanHostResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'seller': json['seller'],
    'hosted': json['hosted'],
    'max': json['max'],
  };
}

export function GetWorldSpaceCanHostResponseDataToJSON(value?: GetWorldSpaceCanHostResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'seller': value.seller,
    'hosted': value.hosted,
    'max': value.max,
  };
}

