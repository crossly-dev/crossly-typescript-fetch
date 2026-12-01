import { exists, mapValues } from '../../runtime.ts';
export interface GetSellerProfileResponseDataResolvedMilestones {
  key: GetSellerProfileResponseDataResolvedMilestonesKeyEnum;
  achievedAt: string;
  verified: boolean;
}

export enum GetSellerProfileResponseDataResolvedMilestonesKeyEnum {
  FirstSale = 'first_sale',
  Gmv10k = 'gmv_10k',
  Gmv50k = 'gmv_50k',
  Gmv100k = 'gmv_100k',
  Gmv250k = 'gmv_250k',
  Gmv500k = 'gmv_500k',
  Gmv1m = 'gmv_1m',
  Gmv5m = 'gmv_5m',
  Items100 = 'items_100',
  Items1k = 'items_1k',
  Items10k = 'items_10k',
  Items100k = 'items_100k',
  Platforms3 = 'platforms_3',
  Platforms5 = 'platforms_5',
  Platforms10 = 'platforms_10',
  Streak12w = 'streak_12w',
  Streak52w = 'streak_52w',
  Years1 = 'years_1',
  Years3 = 'years_3',
  Years5 = 'years_5',
  BestSale1k = 'best_sale_1k',
  BestSale10k = 'best_sale_10k',
  Countries10 = 'countries_10',
  Countries25 = 'countries_25',
  RepeatBuyers100 = 'repeat_buyers_100',
  Vault10 = 'vault_10',
  Vault100 = 'vault_100',
  Graded100 = 'graded_100',
  Wholesale10k = 'wholesale_10k'
}

export function GetSellerProfileResponseDataResolvedMilestonesFromJSON(json: any): GetSellerProfileResponseDataResolvedMilestones {
  return GetSellerProfileResponseDataResolvedMilestonesFromJSONTyped(json, false);
}

export function GetSellerProfileResponseDataResolvedMilestonesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSellerProfileResponseDataResolvedMilestones {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'achievedAt': json['achievedAt'],
    'verified': json['verified'],
  };
}

export function GetSellerProfileResponseDataResolvedMilestonesToJSON(value?: GetSellerProfileResponseDataResolvedMilestones | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'achievedAt': value.achievedAt,
    'verified': value.verified,
  };
}

