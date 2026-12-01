import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldFitValueResponseData {
  cents: number;
  pieces: number;
  priced: number;
  share: boolean;
}

export function GetWorldFitValueResponseDataFromJSON(json: any): GetWorldFitValueResponseData {
  return GetWorldFitValueResponseDataFromJSONTyped(json, false);
}

export function GetWorldFitValueResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldFitValueResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'cents': json['cents'],
    'pieces': json['pieces'],
    'priced': json['priced'],
    'share': json['share'],
  };
}

export function GetWorldFitValueResponseDataToJSON(value?: GetWorldFitValueResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'cents': value.cents,
    'pieces': value.pieces,
    'priced': value.priced,
    'share': value.share,
  };
}

