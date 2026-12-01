import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerListingResaleValueResponseData {
  brand: string;
  category: string;
  medianCents: number;
  comps: number;
  keepsPct?: number | null;
  buybackCents?: number | null;
  buybackDays: number;
}

export function GetBuyerListingResaleValueResponseDataFromJSON(json: any): GetBuyerListingResaleValueResponseData {
  return GetBuyerListingResaleValueResponseDataFromJSONTyped(json, false);
}

export function GetBuyerListingResaleValueResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerListingResaleValueResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'brand': json['brand'],
    'category': json['category'],
    'medianCents': json['medianCents'],
    'comps': json['comps'],
    'keepsPct': !exists(json, 'keepsPct') ? undefined : json['keepsPct'],
    'buybackCents': !exists(json, 'buybackCents') ? undefined : json['buybackCents'],
    'buybackDays': json['buybackDays'],
  };
}

export function GetBuyerListingResaleValueResponseDataToJSON(value?: GetBuyerListingResaleValueResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'brand': value.brand,
    'category': value.category,
    'medianCents': value.medianCents,
    'comps': value.comps,
    'keepsPct': value.keepsPct,
    'buybackCents': value.buybackCents,
    'buybackDays': value.buybackDays,
  };
}

