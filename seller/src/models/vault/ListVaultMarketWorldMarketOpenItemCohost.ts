import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketWorldCohostsItemCreator,
  ListVaultMarketWorldCohostsItemCreatorFromJSON,
  ListVaultMarketWorldCohostsItemCreatorFromJSONTyped,
  ListVaultMarketWorldCohostsItemCreatorToJSON,
} from './ListVaultMarketWorldCohostsItemCreator.ts';

/**
 * A verified creator co-hosting the launch show (creator-cohosts.ts), with the disclosure when they may earn from it.
 */
export interface ListVaultMarketWorldMarketOpenItemCohost {
  creator: ListVaultMarketWorldCohostsItemCreator;
  /**
   * "Co-hosted by <creator>" (ASCII, fits the world boards).
   */
  line: string;
  roomTitle: string;
  roomPresenceSlug: string;
  roomWorldHref: string;
  /**
   * Present when the creator is in the creator programme (may earn a share of the fee Crossly keeps).
   */
  disclosure?: string | null;
}

export function ListVaultMarketWorldMarketOpenItemCohostFromJSON(json: any): ListVaultMarketWorldMarketOpenItemCohost {
  return ListVaultMarketWorldMarketOpenItemCohostFromJSONTyped(json, false);
}

export function ListVaultMarketWorldMarketOpenItemCohostFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketWorldMarketOpenItemCohost {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'creator': ListVaultMarketWorldCohostsItemCreatorFromJSON(json['creator']),
    'line': json['line'],
    'roomTitle': json['roomTitle'],
    'roomPresenceSlug': json['roomPresenceSlug'],
    'roomWorldHref': json['roomWorldHref'],
    'disclosure': !exists(json, 'disclosure') ? undefined : json['disclosure'],
  };
}

export function ListVaultMarketWorldMarketOpenItemCohostToJSON(value?: ListVaultMarketWorldMarketOpenItemCohost | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'creator': ListVaultMarketWorldCohostsItemCreatorToJSON(value.creator),
    'line': value.line,
    'roomTitle': value.roomTitle,
    'roomPresenceSlug': value.roomPresenceSlug,
    'roomWorldHref': value.roomWorldHref,
    'disclosure': value.disclosure,
  };
}

