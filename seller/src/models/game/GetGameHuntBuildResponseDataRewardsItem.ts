import { exists, mapValues } from '../../runtime.ts';
export interface GetGameHuntBuildResponseDataRewardsItem {
  kind: string;
  discountCodeId?: string;
  centsEach?: number;
  cosmeticId?: string;
  pointsEach?: number;
}

export function GetGameHuntBuildResponseDataRewardsItemFromJSON(json: any): GetGameHuntBuildResponseDataRewardsItem {
  return GetGameHuntBuildResponseDataRewardsItemFromJSONTyped(json, false);
}

export function GetGameHuntBuildResponseDataRewardsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetGameHuntBuildResponseDataRewardsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'discountCodeId': !exists(json, 'discountCodeId') ? undefined : json['discountCodeId'],
    'centsEach': !exists(json, 'centsEach') ? undefined : json['centsEach'],
    'cosmeticId': !exists(json, 'cosmeticId') ? undefined : json['cosmeticId'],
    'pointsEach': !exists(json, 'pointsEach') ? undefined : json['pointsEach'],
  };
}

export function GetGameHuntBuildResponseDataRewardsItemToJSON(value?: GetGameHuntBuildResponseDataRewardsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'discountCodeId': value.discountCodeId,
    'centsEach': value.centsEach,
    'cosmeticId': value.cosmeticId,
    'pointsEach': value.pointsEach,
  };
}

