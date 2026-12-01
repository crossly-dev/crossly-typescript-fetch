import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldPolicyMeResponseDataReasons {
  canPlay?: string | null;
  canChat?: string | null;
  canUseVoice?: string | null;
  canBuy?: string | null;
  canBuyPaidRandom?: string | null;
  canTrade?: string | null;
  canSeeExternalLinks?: string | null;
  canSeeAds?: string | null;
  canJoinContests?: string | null;
  canViewMature?: string | null;
  canJoinMature?: string | null;
}

export function GetWorldPolicyMeResponseDataReasonsFromJSON(json: any): GetWorldPolicyMeResponseDataReasons {
  return GetWorldPolicyMeResponseDataReasonsFromJSONTyped(json, false);
}

export function GetWorldPolicyMeResponseDataReasonsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPolicyMeResponseDataReasons {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'canPlay': !exists(json, 'canPlay') ? undefined : json['canPlay'],
    'canChat': !exists(json, 'canChat') ? undefined : json['canChat'],
    'canUseVoice': !exists(json, 'canUseVoice') ? undefined : json['canUseVoice'],
    'canBuy': !exists(json, 'canBuy') ? undefined : json['canBuy'],
    'canBuyPaidRandom': !exists(json, 'canBuyPaidRandom') ? undefined : json['canBuyPaidRandom'],
    'canTrade': !exists(json, 'canTrade') ? undefined : json['canTrade'],
    'canSeeExternalLinks': !exists(json, 'canSeeExternalLinks') ? undefined : json['canSeeExternalLinks'],
    'canSeeAds': !exists(json, 'canSeeAds') ? undefined : json['canSeeAds'],
    'canJoinContests': !exists(json, 'canJoinContests') ? undefined : json['canJoinContests'],
    'canViewMature': !exists(json, 'canViewMature') ? undefined : json['canViewMature'],
    'canJoinMature': !exists(json, 'canJoinMature') ? undefined : json['canJoinMature'],
  };
}

export function GetWorldPolicyMeResponseDataReasonsToJSON(value?: GetWorldPolicyMeResponseDataReasons | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'canPlay': value.canPlay,
    'canChat': value.canChat,
    'canUseVoice': value.canUseVoice,
    'canBuy': value.canBuy,
    'canBuyPaidRandom': value.canBuyPaidRandom,
    'canTrade': value.canTrade,
    'canSeeExternalLinks': value.canSeeExternalLinks,
    'canSeeAds': value.canSeeAds,
    'canJoinContests': value.canJoinContests,
    'canViewMature': value.canViewMature,
    'canJoinMature': value.canJoinMature,
  };
}

