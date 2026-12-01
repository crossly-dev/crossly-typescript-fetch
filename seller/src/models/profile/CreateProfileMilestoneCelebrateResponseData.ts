import { exists, mapValues } from '../../runtime.ts';
export interface CreateProfileMilestoneCelebrateResponseData {
  milestone: CreateProfileMilestoneCelebrateResponseDataMilestoneEnum;
  codeId: string;
  code: string;
  percentOff: number;
  endsAt?: string | null;
  bannerText: string;
  /**
   * False when this call made the code; true when it returned the one an earlier call made.
   */
  existing: boolean;
}

export enum CreateProfileMilestoneCelebrateResponseDataMilestoneEnum {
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

export function CreateProfileMilestoneCelebrateResponseDataFromJSON(json: any): CreateProfileMilestoneCelebrateResponseData {
  return CreateProfileMilestoneCelebrateResponseDataFromJSONTyped(json, false);
}

export function CreateProfileMilestoneCelebrateResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProfileMilestoneCelebrateResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'milestone': json['milestone'],
    'codeId': json['codeId'],
    'code': json['code'],
    'percentOff': json['percentOff'],
    'endsAt': !exists(json, 'endsAt') ? undefined : json['endsAt'],
    'bannerText': json['bannerText'],
    'existing': json['existing'],
  };
}

export function CreateProfileMilestoneCelebrateResponseDataToJSON(value?: CreateProfileMilestoneCelebrateResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'milestone': value.milestone,
    'codeId': value.codeId,
    'code': value.code,
    'percentOff': value.percentOff,
    'endsAt': value.endsAt,
    'bannerText': value.bannerText,
    'existing': value.existing,
  };
}

