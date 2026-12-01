import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldExperienceExperimentsItemTargetingPlatformsItem,
  ListWorldExperienceExperimentsItemTargetingPlatformsItemFromJSON,
  ListWorldExperienceExperimentsItemTargetingPlatformsItemFromJSONTyped,
  ListWorldExperienceExperimentsItemTargetingPlatformsItemToJSON,
} from './ListWorldExperienceExperimentsItemTargetingPlatformsItem.ts';

export interface ListWorldExperienceExperimentsItemTargeting {
  /**
   * Place version ids the rule applies to (per-version targeting: canary a value with a rollout).
   */
  versionIds?: Array<string> | null;
  /**
   * ISO country codes (the player's join region).
   */
  regions?: Array<string> | null;
  platforms?: Array<ListWorldExperienceExperimentsItemTargetingPlatformsItem> | null;
  audience?: ListWorldExperienceExperimentsItemTargetingAudienceEnum;
  /**
   * Share of players (stable per player, 0–100).
   */
  percent?: number | null;
}

export enum ListWorldExperienceExperimentsItemTargetingAudienceEnum {
  New = 'new',
  Returning = 'returning'
}

export function ListWorldExperienceExperimentsItemTargetingFromJSON(json: any): ListWorldExperienceExperimentsItemTargeting {
  return ListWorldExperienceExperimentsItemTargetingFromJSONTyped(json, false);
}

export function ListWorldExperienceExperimentsItemTargetingFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceExperimentsItemTargeting {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'versionIds': !exists(json, 'versionIds') ? undefined : json['versionIds'],
    'regions': !exists(json, 'regions') ? undefined : json['regions'],
    'platforms': !exists(json, 'platforms') ? undefined : (json['platforms'] === null ? null : (json['platforms'] as Array<any>).map(ListWorldExperienceExperimentsItemTargetingPlatformsItemFromJSON)),
    'audience': !exists(json, 'audience') ? undefined : json['audience'],
    'percent': !exists(json, 'percent') ? undefined : json['percent'],
  };
}

export function ListWorldExperienceExperimentsItemTargetingToJSON(value?: ListWorldExperienceExperimentsItemTargeting | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'versionIds': value.versionIds,
    'regions': value.regions,
    'platforms': value.platforms === undefined ? undefined : (value.platforms === null ? null : (value.platforms as Array<any>).map(ListWorldExperienceExperimentsItemTargetingPlatformsItemToJSON)),
    'audience': value.audience,
    'percent': value.percent,
  };
}

