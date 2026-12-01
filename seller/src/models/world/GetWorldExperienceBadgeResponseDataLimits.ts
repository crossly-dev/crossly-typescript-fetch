import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceBadgeResponseDataLimits {
  /**
   * Badges one game may define (disabled ones count: awards keep pointing at them).
   */
  maxPerExperience: number;
  nameMax: number;
  descriptionMax: number;
  /**
   * AwardBadge per server per minute: base + per player on the server.
   */
  awardBase: number;
  awardPerPlayer: number;
  /**
   * AwardBadge across all of a game's servers per minute.
   */
  awardPerExperience: number;
  /**
   * UserHasBadge / CheckUserBadges / GetBadgeInfo per server per minute.
   */
  readBase: number;
  readPerPlayer: number;
  /**
   * CheckUserBadgesAsync takes at most this many ids.
   */
  checkMax: number;
}

export function GetWorldExperienceBadgeResponseDataLimitsFromJSON(json: any): GetWorldExperienceBadgeResponseDataLimits {
  return GetWorldExperienceBadgeResponseDataLimitsFromJSONTyped(json, false);
}

export function GetWorldExperienceBadgeResponseDataLimitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceBadgeResponseDataLimits {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'maxPerExperience': json['maxPerExperience'],
    'nameMax': json['nameMax'],
    'descriptionMax': json['descriptionMax'],
    'awardBase': json['awardBase'],
    'awardPerPlayer': json['awardPerPlayer'],
    'awardPerExperience': json['awardPerExperience'],
    'readBase': json['readBase'],
    'readPerPlayer': json['readPerPlayer'],
    'checkMax': json['checkMax'],
  };
}

export function GetWorldExperienceBadgeResponseDataLimitsToJSON(value?: GetWorldExperienceBadgeResponseDataLimits | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'maxPerExperience': value.maxPerExperience,
    'nameMax': value.nameMax,
    'descriptionMax': value.descriptionMax,
    'awardBase': value.awardBase,
    'awardPerPlayer': value.awardPerPlayer,
    'awardPerExperience': value.awardPerExperience,
    'readBase': value.readBase,
    'readPerPlayer': value.readPerPlayer,
    'checkMax': value.checkMax,
  };
}

