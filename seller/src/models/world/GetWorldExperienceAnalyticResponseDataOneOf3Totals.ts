import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceAnalyticResponseDataOneOf3Totals {
  revenueNetCents: number;
  creatorShareCents: number;
  arpdauCents: number;
  arppuCents: number;
  payerConversion?: number | null;
}

export function GetWorldExperienceAnalyticResponseDataOneOf3TotalsFromJSON(json: any): GetWorldExperienceAnalyticResponseDataOneOf3Totals {
  return GetWorldExperienceAnalyticResponseDataOneOf3TotalsFromJSONTyped(json, false);
}

export function GetWorldExperienceAnalyticResponseDataOneOf3TotalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAnalyticResponseDataOneOf3Totals {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'revenueNetCents': json['revenueNetCents'],
    'creatorShareCents': json['creatorShareCents'],
    'arpdauCents': json['arpdauCents'],
    'arppuCents': json['arppuCents'],
    'payerConversion': !exists(json, 'payerConversion') ? undefined : json['payerConversion'],
  };
}

export function GetWorldExperienceAnalyticResponseDataOneOf3TotalsToJSON(value?: GetWorldExperienceAnalyticResponseDataOneOf3Totals | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'revenueNetCents': value.revenueNetCents,
    'creatorShareCents': value.creatorShareCents,
    'arpdauCents': value.arpdauCents,
    'arppuCents': value.arppuCents,
    'payerConversion': value.payerConversion,
  };
}

