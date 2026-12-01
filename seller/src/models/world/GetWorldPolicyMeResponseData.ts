import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldPolicyMeResponseDataMatureStepsItem,
  GetWorldPolicyMeResponseDataMatureStepsItemFromJSON,
  GetWorldPolicyMeResponseDataMatureStepsItemFromJSONTyped,
  GetWorldPolicyMeResponseDataMatureStepsItemToJSON,
} from './GetWorldPolicyMeResponseDataMatureStepsItem.ts';
import {
  GetWorldPolicyMeResponseDataPlayStepsItem,
  GetWorldPolicyMeResponseDataPlayStepsItemFromJSON,
  GetWorldPolicyMeResponseDataPlayStepsItemFromJSONTyped,
  GetWorldPolicyMeResponseDataPlayStepsItemToJSON,
} from './GetWorldPolicyMeResponseDataPlayStepsItem.ts';
import {
  GetWorldPolicyMeResponseDataReasons,
  GetWorldPolicyMeResponseDataReasonsFromJSON,
  GetWorldPolicyMeResponseDataReasonsFromJSONTyped,
  GetWorldPolicyMeResponseDataReasonsToJSON,
} from './GetWorldPolicyMeResponseDataReasons.ts';

export interface GetWorldPolicyMeResponseData {
  /**
   * May join experiences at all (region not blocked; a parent link where the law needs one).
   */
  canPlay: boolean;
  /**
   * What stands in the way of playing ([] when canPlay).
   */
  playSteps: Array<GetWorldPolicyMeResponseDataPlayStepsItem>;
  canChat: boolean;
  chatLevel: GetWorldPolicyMeResponseDataChatLevelEnum;
  /**
   * Voice in experiences is not at launch (07 §4: 13+ with age estimation, later).
   */
  canUseVoice: boolean;
  canBuy: boolean;
  canBuyPaidRandom: boolean;
  canTrade: boolean;
  /**
   * crossly.com links only, 13+.
   */
  canSeeExternalLinks: boolean;
  canSeeAds: boolean;
  /**
   * Skill contests with paid entry: 18+, listed jurisdictions only.
   */
  canJoinContests: boolean;
  ratingCeiling: GetWorldPolicyMeResponseDataRatingCeilingEnum;
  /**
   * Mature experiences show in discovery for this viewer.
   */
  canViewMature: boolean;
  /**
   * …and may be joined.
   */
  canJoinMature: boolean;
  /**
   * What still stands between this viewer and Mature, in order ([] when eligible).
   */
  matureSteps: Array<GetWorldPolicyMeResponseDataMatureStepsItem>;
  /**
   * The Mature minimum age for this viewer's regions (17 only where every region allows it).
   */
  matureMinAge: number;
  /**
   * Chat only with friends (mutual follows): every under-18 unless a linked parent turned chat "on".
   */
  chatFriendsOnly: boolean;
  /**
   * Crossly Carnival purchases per calendar month (parental controls), cents; null = no limit.
   */
  monthlySpendLimitCents?: number | null;
  /**
   * A linked parent's controls apply to this account.
   */
  parentalControls: boolean;
  /**
   * The first valid region given (coarse ISO country), '' when unknown.
   */
  region: string;
  ageBand: GetWorldPolicyMeResponseDataAgeBandEnum;
  reasons: GetWorldPolicyMeResponseDataReasons;
}

export enum GetWorldPolicyMeResponseDataChatLevelEnum {
  Off = 'off',
  Verified = 'verified',
  Standard = 'standard',
  Strict = 'strict'
}/**
*/
export enum GetWorldPolicyMeResponseDataRatingCeilingEnum {
  Everyone = 'everyone',
  Teen = 'teen',
  Mature = 'mature'
}/**
*/
export enum GetWorldPolicyMeResponseDataAgeBandEnum {
  Unknown = 'unknown',
  Adult = 'adult',
  Under13 = 'under13',
  _13to17 = '13to17'
}

export function GetWorldPolicyMeResponseDataFromJSON(json: any): GetWorldPolicyMeResponseData {
  return GetWorldPolicyMeResponseDataFromJSONTyped(json, false);
}

export function GetWorldPolicyMeResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPolicyMeResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'canPlay': json['canPlay'],
    'playSteps': ((json['playSteps'] as Array<any>).map(GetWorldPolicyMeResponseDataPlayStepsItemFromJSON)),
    'canChat': json['canChat'],
    'chatLevel': json['chatLevel'],
    'canUseVoice': json['canUseVoice'],
    'canBuy': json['canBuy'],
    'canBuyPaidRandom': json['canBuyPaidRandom'],
    'canTrade': json['canTrade'],
    'canSeeExternalLinks': json['canSeeExternalLinks'],
    'canSeeAds': json['canSeeAds'],
    'canJoinContests': json['canJoinContests'],
    'ratingCeiling': json['ratingCeiling'],
    'canViewMature': json['canViewMature'],
    'canJoinMature': json['canJoinMature'],
    'matureSteps': ((json['matureSteps'] as Array<any>).map(GetWorldPolicyMeResponseDataMatureStepsItemFromJSON)),
    'matureMinAge': json['matureMinAge'],
    'chatFriendsOnly': json['chatFriendsOnly'],
    'monthlySpendLimitCents': !exists(json, 'monthlySpendLimitCents') ? undefined : json['monthlySpendLimitCents'],
    'parentalControls': json['parentalControls'],
    'region': json['region'],
    'ageBand': json['ageBand'],
    'reasons': GetWorldPolicyMeResponseDataReasonsFromJSON(json['reasons']),
  };
}

export function GetWorldPolicyMeResponseDataToJSON(value?: GetWorldPolicyMeResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'canPlay': value.canPlay,
    'playSteps': ((value.playSteps as Array<any>).map(GetWorldPolicyMeResponseDataPlayStepsItemToJSON)),
    'canChat': value.canChat,
    'chatLevel': value.chatLevel,
    'canUseVoice': value.canUseVoice,
    'canBuy': value.canBuy,
    'canBuyPaidRandom': value.canBuyPaidRandom,
    'canTrade': value.canTrade,
    'canSeeExternalLinks': value.canSeeExternalLinks,
    'canSeeAds': value.canSeeAds,
    'canJoinContests': value.canJoinContests,
    'ratingCeiling': value.ratingCeiling,
    'canViewMature': value.canViewMature,
    'canJoinMature': value.canJoinMature,
    'matureSteps': ((value.matureSteps as Array<any>).map(GetWorldPolicyMeResponseDataMatureStepsItemToJSON)),
    'matureMinAge': value.matureMinAge,
    'chatFriendsOnly': value.chatFriendsOnly,
    'monthlySpendLimitCents': value.monthlySpendLimitCents,
    'parentalControls': value.parentalControls,
    'region': value.region,
    'ageBand': value.ageBand,
    'reasons': GetWorldPolicyMeResponseDataReasonsToJSON(value.reasons),
  };
}

