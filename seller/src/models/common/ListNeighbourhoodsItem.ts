import { exists, mapValues } from '../../runtime.ts';
import {
  ListNeighbourhoodsItemAnchor,
  ListNeighbourhoodsItemAnchorFromJSON,
  ListNeighbourhoodsItemAnchorFromJSONTyped,
  ListNeighbourhoodsItemAnchorToJSON,
} from './ListNeighbourhoodsItemAnchor.ts';
import {
  ListNeighbourhoodsItemNextEvent,
  ListNeighbourhoodsItemNextEventFromJSON,
  ListNeighbourhoodsItemNextEventFromJSONTyped,
  ListNeighbourhoodsItemNextEventToJSON,
} from './ListNeighbourhoodsItemNextEvent.ts';

export interface ListNeighbourhoodsItem {
  slug: ListNeighbourhoodsItemSlugEnum;
  name: string;
  tagline: string;
  who: string;
  anchor: ListNeighbourhoodsItemAnchor;
  accent: string;
  /**
   * Open by the shared rule: NEIGHBOURHOOD_MIN_SHOPS businesses, or a street event on now.
   */
  open: boolean;
  /**
   * "Open - 7 shops" / "Opening soon - 2 of 6 shops".
   */
  status: string;
  shops: number;
  stallsToday: number;
  openStalls: number;
  minShops: number;
  nextEvent?: ListNeighbourhoodsItemNextEvent | null;
  /**
   * Where it is on the web (`/c/<slug>`); the app opens crossly.net + this.
   */
  url: string;
}

export enum ListNeighbourhoodsItemSlugEnum {
  SneakerRow = 'sneaker-row',
  CardDistrict = 'card-district',
  VintageAlley = 'vintage-alley',
  VinylLane = 'vinyl-lane'
}

export function ListNeighbourhoodsItemFromJSON(json: any): ListNeighbourhoodsItem {
  return ListNeighbourhoodsItemFromJSONTyped(json, false);
}

export function ListNeighbourhoodsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListNeighbourhoodsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slug': json['slug'],
    'name': json['name'],
    'tagline': json['tagline'],
    'who': json['who'],
    'anchor': ListNeighbourhoodsItemAnchorFromJSON(json['anchor']),
    'accent': json['accent'],
    'open': json['open'],
    'status': json['status'],
    'shops': json['shops'],
    'stallsToday': json['stallsToday'],
    'openStalls': json['openStalls'],
    'minShops': json['minShops'],
    'nextEvent': !exists(json, 'nextEvent') ? undefined : ListNeighbourhoodsItemNextEventFromJSON(json['nextEvent']),
    'url': json['url'],
  };
}

export function ListNeighbourhoodsItemToJSON(value?: ListNeighbourhoodsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slug': value.slug,
    'name': value.name,
    'tagline': value.tagline,
    'who': value.who,
    'anchor': ListNeighbourhoodsItemAnchorToJSON(value.anchor),
    'accent': value.accent,
    'open': value.open,
    'status': value.status,
    'shops': value.shops,
    'stallsToday': value.stallsToday,
    'openStalls': value.openStalls,
    'minShops': value.minShops,
    'nextEvent': ListNeighbourhoodsItemNextEventToJSON(value.nextEvent),
    'url': value.url,
  };
}

