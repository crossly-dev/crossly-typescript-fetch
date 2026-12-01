import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceRewardResponseDataRates {
  cosm: string;
  cbx: string;
  free: string;
  never: string;
  card: string;
}

export function GetWorldExperienceRewardResponseDataRatesFromJSON(json: any): GetWorldExperienceRewardResponseDataRates {
  return GetWorldExperienceRewardResponseDataRatesFromJSONTyped(json, false);
}

export function GetWorldExperienceRewardResponseDataRatesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceRewardResponseDataRates {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'cosm': json['cosm'],
    'cbx': json['cbx'],
    'free': json['free'],
    'never': json['never'],
    'card': json['card'],
  };
}

export function GetWorldExperienceRewardResponseDataRatesToJSON(value?: GetWorldExperienceRewardResponseDataRates | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'cosm': value.cosm,
    'cbx': value.cbx,
    'free': value.free,
    'never': value.never,
    'card': value.card,
  };
}

