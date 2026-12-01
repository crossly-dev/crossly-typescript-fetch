import { exists, mapValues } from '../../runtime.ts';
export interface GetAutomationActivityResponseDataSummaryCounts {
  relist: number;
  bump: number;
  offerSent: number;
  selfShare: number;
  communityShare: number;
  partyShare: number;
  follow: number;
  unfollow: number;
}

export function GetAutomationActivityResponseDataSummaryCountsFromJSON(json: any): GetAutomationActivityResponseDataSummaryCounts {
  return GetAutomationActivityResponseDataSummaryCountsFromJSONTyped(json, false);
}

export function GetAutomationActivityResponseDataSummaryCountsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAutomationActivityResponseDataSummaryCounts {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'relist': json['relist'],
    'bump': json['bump'],
    'offerSent': json['offer_sent'],
    'selfShare': json['self_share'],
    'communityShare': json['community_share'],
    'partyShare': json['party_share'],
    'follow': json['follow'],
    'unfollow': json['unfollow'],
  };
}

export function GetAutomationActivityResponseDataSummaryCountsToJSON(value?: GetAutomationActivityResponseDataSummaryCounts | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'relist': value.relist,
    'bump': value.bump,
    'offer_sent': value.offerSent,
    'self_share': value.selfShare,
    'community_share': value.communityShare,
    'party_share': value.partyShare,
    'follow': value.follow,
    'unfollow': value.unfollow,
  };
}

