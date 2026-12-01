import { exists, mapValues } from '../../runtime.ts';
export interface GetSellerShareTargetResponseDataMilestones {
  pageUrl: string;
  imageUrl: string;
  key: string;
  label: string;
  tier: string;
  achievedAt: string;
  verified: boolean;
}

export function GetSellerShareTargetResponseDataMilestonesFromJSON(json: any): GetSellerShareTargetResponseDataMilestones {
  return GetSellerShareTargetResponseDataMilestonesFromJSONTyped(json, false);
}

export function GetSellerShareTargetResponseDataMilestonesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSellerShareTargetResponseDataMilestones {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'pageUrl': json['pageUrl'],
    'imageUrl': json['imageUrl'],
    'key': json['key'],
    'label': json['label'],
    'tier': json['tier'],
    'achievedAt': json['achievedAt'],
    'verified': json['verified'],
  };
}

export function GetSellerShareTargetResponseDataMilestonesToJSON(value?: GetSellerShareTargetResponseDataMilestones | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'pageUrl': value.pageUrl,
    'imageUrl': value.imageUrl,
    'key': value.key,
    'label': value.label,
    'tier': value.tier,
    'achievedAt': value.achievedAt,
    'verified': value.verified,
  };
}

