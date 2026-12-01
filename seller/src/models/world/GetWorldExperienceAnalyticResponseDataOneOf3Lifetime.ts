import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceAnalyticResponseDataOneOf3Lifetime {
  sales: number;
  taxCents: number;
  netCents: number;
  refundedCents: number;
  grossCents: number;
  chargebackCents: number;
  creatorShareCents: number;
}

export function GetWorldExperienceAnalyticResponseDataOneOf3LifetimeFromJSON(json: any): GetWorldExperienceAnalyticResponseDataOneOf3Lifetime {
  return GetWorldExperienceAnalyticResponseDataOneOf3LifetimeFromJSONTyped(json, false);
}

export function GetWorldExperienceAnalyticResponseDataOneOf3LifetimeFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAnalyticResponseDataOneOf3Lifetime {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sales': json['sales'],
    'taxCents': json['taxCents'],
    'netCents': json['netCents'],
    'refundedCents': json['refundedCents'],
    'grossCents': json['grossCents'],
    'chargebackCents': json['chargebackCents'],
    'creatorShareCents': json['creatorShareCents'],
  };
}

export function GetWorldExperienceAnalyticResponseDataOneOf3LifetimeToJSON(value?: GetWorldExperienceAnalyticResponseDataOneOf3Lifetime | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sales': value.sales,
    'taxCents': value.taxCents,
    'netCents': value.netCents,
    'refundedCents': value.refundedCents,
    'grossCents': value.grossCents,
    'chargebackCents': value.chargebackCents,
    'creatorShareCents': value.creatorShareCents,
  };
}

