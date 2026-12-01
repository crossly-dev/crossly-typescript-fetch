import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceAnalyticResponseDataOneOf3Products {
  productId: string;
  name: string;
  kind: string;
  sales: number;
  grossCents: number;
  taxCents: number;
  refundedCents: number;
  chargebackCents: number;
  netCents: number;
  creatorShareCents: number;
}

export function GetWorldExperienceAnalyticResponseDataOneOf3ProductsFromJSON(json: any): GetWorldExperienceAnalyticResponseDataOneOf3Products {
  return GetWorldExperienceAnalyticResponseDataOneOf3ProductsFromJSONTyped(json, false);
}

export function GetWorldExperienceAnalyticResponseDataOneOf3ProductsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAnalyticResponseDataOneOf3Products {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'productId': json['productId'],
    'name': json['name'],
    'kind': json['kind'],
    'sales': json['sales'],
    'grossCents': json['grossCents'],
    'taxCents': json['taxCents'],
    'refundedCents': json['refundedCents'],
    'chargebackCents': json['chargebackCents'],
    'netCents': json['netCents'],
    'creatorShareCents': json['creatorShareCents'],
  };
}

export function GetWorldExperienceAnalyticResponseDataOneOf3ProductsToJSON(value?: GetWorldExperienceAnalyticResponseDataOneOf3Products | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'productId': value.productId,
    'name': value.name,
    'kind': value.kind,
    'sales': value.sales,
    'grossCents': value.grossCents,
    'taxCents': value.taxCents,
    'refundedCents': value.refundedCents,
    'chargebackCents': value.chargebackCents,
    'netCents': value.netCents,
    'creatorShareCents': value.creatorShareCents,
  };
}

