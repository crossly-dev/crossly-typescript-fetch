import { exists, mapValues } from '../../runtime.ts';
export interface UpdateSponsoredAdBoostResponseData {
  boosted: number;
}

export function UpdateSponsoredAdBoostResponseDataFromJSON(json: any): UpdateSponsoredAdBoostResponseData {
  return UpdateSponsoredAdBoostResponseDataFromJSONTyped(json, false);
}

export function UpdateSponsoredAdBoostResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSponsoredAdBoostResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'boosted': json['boosted'],
  };
}

export function UpdateSponsoredAdBoostResponseDataToJSON(value?: UpdateSponsoredAdBoostResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'boosted': value.boosted,
  };
}

