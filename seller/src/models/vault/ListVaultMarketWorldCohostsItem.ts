import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketWorldCohostsItemCreator,
  ListVaultMarketWorldCohostsItemCreatorFromJSON,
  ListVaultMarketWorldCohostsItemCreatorFromJSONTyped,
  ListVaultMarketWorldCohostsItemCreatorToJSON,
} from './ListVaultMarketWorldCohostsItemCreator.ts';
import {
  ListVaultMarketWorldCohostsItemShow,
  ListVaultMarketWorldCohostsItemShowFromJSON,
  ListVaultMarketWorldCohostsItemShowFromJSONTyped,
  ListVaultMarketWorldCohostsItemShowToJSON,
} from './ListVaultMarketWorldCohostsItemShow.ts';

export interface ListVaultMarketWorldCohostsItem {
  keySlug: string;
  title: string;
  phase: ListVaultMarketWorldCohostsItemPhaseEnum;
  opensAt?: string | null;
  liveAt?: string | null;
  show?: ListVaultMarketWorldCohostsItemShow | null;
  openingHref: string;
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

export enum ListVaultMarketWorldCohostsItemPhaseEnum {
  Live = 'live',
  Scheduled = 'scheduled',
  Soon = 'soon'
}

export function ListVaultMarketWorldCohostsItemFromJSON(json: any): ListVaultMarketWorldCohostsItem {
  return ListVaultMarketWorldCohostsItemFromJSONTyped(json, false);
}

export function ListVaultMarketWorldCohostsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketWorldCohostsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'keySlug': json['keySlug'],
    'title': json['title'],
    'phase': json['phase'],
    'opensAt': !exists(json, 'opensAt') ? undefined : json['opensAt'],
    'liveAt': !exists(json, 'liveAt') ? undefined : json['liveAt'],
    'show': !exists(json, 'show') ? undefined : ListVaultMarketWorldCohostsItemShowFromJSON(json['show']),
    'openingHref': json['openingHref'],
    'creator': ListVaultMarketWorldCohostsItemCreatorFromJSON(json['creator']),
    'line': json['line'],
    'roomTitle': json['roomTitle'],
    'roomPresenceSlug': json['roomPresenceSlug'],
    'roomWorldHref': json['roomWorldHref'],
    'disclosure': !exists(json, 'disclosure') ? undefined : json['disclosure'],
  };
}

export function ListVaultMarketWorldCohostsItemToJSON(value?: ListVaultMarketWorldCohostsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'keySlug': value.keySlug,
    'title': value.title,
    'phase': value.phase,
    'opensAt': value.opensAt,
    'liveAt': value.liveAt,
    'show': ListVaultMarketWorldCohostsItemShowToJSON(value.show),
    'openingHref': value.openingHref,
    'creator': ListVaultMarketWorldCohostsItemCreatorToJSON(value.creator),
    'line': value.line,
    'roomTitle': value.roomTitle,
    'roomPresenceSlug': value.roomPresenceSlug,
    'roomWorldHref': value.roomWorldHref,
    'disclosure': value.disclosure,
  };
}

