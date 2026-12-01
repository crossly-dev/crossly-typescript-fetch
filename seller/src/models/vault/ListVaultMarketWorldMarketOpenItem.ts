import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketWorldMarketOpenItemCohost,
  ListVaultMarketWorldMarketOpenItemCohostFromJSON,
  ListVaultMarketWorldMarketOpenItemCohostFromJSONTyped,
  ListVaultMarketWorldMarketOpenItemCohostToJSON,
} from './ListVaultMarketWorldMarketOpenItemCohost.ts';
import {
  ListVaultMarketWorldMarketOpenItemShow,
  ListVaultMarketWorldMarketOpenItemShowFromJSON,
  ListVaultMarketWorldMarketOpenItemShowFromJSONTyped,
  ListVaultMarketWorldMarketOpenItemShowToJSON,
} from './ListVaultMarketWorldMarketOpenItemShow.ts';

export interface ListVaultMarketWorldMarketOpenItem {
  slug: string;
  title: string;
  bookKey: string;
  phase: ListVaultMarketWorldMarketOpenItemPhaseEnum;
  opensAt?: string | null;
  liveAt?: string | null;
  /**
   * The board line (ASCII, fits the world boards).
   */
  line: string;
  imageUrl?: string | null;
  unitsOnShelf: number;
  dealersQuoting: number;
  show?: ListVaultMarketWorldMarketOpenItemShow | null;
  openingHref: string;
  marketHref: string;
  cohost?: ListVaultMarketWorldMarketOpenItemCohost | null;
}

export enum ListVaultMarketWorldMarketOpenItemPhaseEnum {
  Live = 'live',
  Scheduled = 'scheduled',
  Soon = 'soon'
}

export function ListVaultMarketWorldMarketOpenItemFromJSON(json: any): ListVaultMarketWorldMarketOpenItem {
  return ListVaultMarketWorldMarketOpenItemFromJSONTyped(json, false);
}

export function ListVaultMarketWorldMarketOpenItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketWorldMarketOpenItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slug': json['slug'],
    'title': json['title'],
    'bookKey': json['bookKey'],
    'phase': json['phase'],
    'opensAt': !exists(json, 'opensAt') ? undefined : json['opensAt'],
    'liveAt': !exists(json, 'liveAt') ? undefined : json['liveAt'],
    'line': json['line'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'unitsOnShelf': json['unitsOnShelf'],
    'dealersQuoting': json['dealersQuoting'],
    'show': !exists(json, 'show') ? undefined : ListVaultMarketWorldMarketOpenItemShowFromJSON(json['show']),
    'openingHref': json['openingHref'],
    'marketHref': json['marketHref'],
    'cohost': !exists(json, 'cohost') ? undefined : ListVaultMarketWorldMarketOpenItemCohostFromJSON(json['cohost']),
  };
}

export function ListVaultMarketWorldMarketOpenItemToJSON(value?: ListVaultMarketWorldMarketOpenItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slug': value.slug,
    'title': value.title,
    'bookKey': value.bookKey,
    'phase': value.phase,
    'opensAt': value.opensAt,
    'liveAt': value.liveAt,
    'line': value.line,
    'imageUrl': value.imageUrl,
    'unitsOnShelf': value.unitsOnShelf,
    'dealersQuoting': value.dealersQuoting,
    'show': ListVaultMarketWorldMarketOpenItemShowToJSON(value.show),
    'openingHref': value.openingHref,
    'marketHref': value.marketHref,
    'cohost': ListVaultMarketWorldMarketOpenItemCohostToJSON(value.cohost),
  };
}

