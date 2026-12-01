import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldFitStatResponseData {
  days: number;
  people: number;
  shops: number;
  offers: number;
}

export function GetWorldFitStatResponseDataFromJSON(json: any): GetWorldFitStatResponseData {
  return GetWorldFitStatResponseDataFromJSONTyped(json, false);
}

export function GetWorldFitStatResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldFitStatResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'days': json['days'],
    'people': json['people'],
    'shops': json['shops'],
    'offers': json['offers'],
  };
}

export function GetWorldFitStatResponseDataToJSON(value?: GetWorldFitStatResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'days': value.days,
    'people': value.people,
    'shops': value.shops,
    'offers': value.offers,
  };
}

