import { exists, mapValues } from '../../runtime.ts';
import {
  GetDiscountOfferRuleResponseDataRulesBands,
  GetDiscountOfferRuleResponseDataRulesBandsFromJSON,
  GetDiscountOfferRuleResponseDataRulesBandsFromJSONTyped,
  GetDiscountOfferRuleResponseDataRulesBandsToJSON,
} from './GetDiscountOfferRuleResponseDataRulesBands.ts';
import {
  GetDiscountOfferRuleResponseDataRulesExclusions,
  GetDiscountOfferRuleResponseDataRulesExclusionsFromJSON,
  GetDiscountOfferRuleResponseDataRulesExclusionsFromJSONTyped,
  GetDiscountOfferRuleResponseDataRulesExclusionsToJSON,
} from './GetDiscountOfferRuleResponseDataRulesExclusions.ts';
import {
  GetDiscountOfferRuleResponseDataRulesFollowUps,
  GetDiscountOfferRuleResponseDataRulesFollowUpsFromJSON,
  GetDiscountOfferRuleResponseDataRulesFollowUpsFromJSONTyped,
  GetDiscountOfferRuleResponseDataRulesFollowUpsToJSON,
} from './GetDiscountOfferRuleResponseDataRulesFollowUps.ts';
import {
  GetDiscountOfferRuleResponseDataRulesPlatforms,
  GetDiscountOfferRuleResponseDataRulesPlatformsFromJSON,
  GetDiscountOfferRuleResponseDataRulesPlatformsFromJSONTyped,
  GetDiscountOfferRuleResponseDataRulesPlatformsToJSON,
} from './GetDiscountOfferRuleResponseDataRulesPlatforms.ts';

export interface GetDiscountOfferRuleResponseDataRules {
  bands: Array<GetDiscountOfferRuleResponseDataRulesBands>;
  exclusions: GetDiscountOfferRuleResponseDataRulesExclusions;
  platforms: Array<GetDiscountOfferRuleResponseDataRulesPlatforms>;
  followUps: Array<GetDiscountOfferRuleResponseDataRulesFollowUps>;
  /**
   * Send once a listing has this many likes (watchers on watcher marketplaces).
   */
  minInterested: number;
}

export function GetDiscountOfferRuleResponseDataRulesFromJSON(json: any): GetDiscountOfferRuleResponseDataRules {
  return GetDiscountOfferRuleResponseDataRulesFromJSONTyped(json, false);
}

export function GetDiscountOfferRuleResponseDataRulesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDiscountOfferRuleResponseDataRules {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bands': ((json['bands'] as Array<any>).map(GetDiscountOfferRuleResponseDataRulesBandsFromJSON)),
    'exclusions': GetDiscountOfferRuleResponseDataRulesExclusionsFromJSON(json['exclusions']),
    'platforms': ((json['platforms'] as Array<any>).map(GetDiscountOfferRuleResponseDataRulesPlatformsFromJSON)),
    'followUps': ((json['followUps'] as Array<any>).map(GetDiscountOfferRuleResponseDataRulesFollowUpsFromJSON)),
    'minInterested': json['minInterested'],
  };
}

export function GetDiscountOfferRuleResponseDataRulesToJSON(value?: GetDiscountOfferRuleResponseDataRules | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bands': ((value.bands as Array<any>).map(GetDiscountOfferRuleResponseDataRulesBandsToJSON)),
    'exclusions': GetDiscountOfferRuleResponseDataRulesExclusionsToJSON(value.exclusions),
    'platforms': ((value.platforms as Array<any>).map(GetDiscountOfferRuleResponseDataRulesPlatformsToJSON)),
    'followUps': ((value.followUps as Array<any>).map(GetDiscountOfferRuleResponseDataRulesFollowUpsToJSON)),
    'minInterested': value.minInterested,
  };
}

