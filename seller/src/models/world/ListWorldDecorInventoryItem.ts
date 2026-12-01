import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldDecorInventoryItemCopies,
  ListWorldDecorInventoryItemCopiesFromJSON,
  ListWorldDecorInventoryItemCopiesFromJSONTyped,
  ListWorldDecorInventoryItemCopiesToJSON,
} from './ListWorldDecorInventoryItemCopies.ts';
import {
  ListWorldDecorInventoryItemPlacements,
  ListWorldDecorInventoryItemPlacementsFromJSON,
  ListWorldDecorInventoryItemPlacementsFromJSONTyped,
  ListWorldDecorInventoryItemPlacementsToJSON,
} from './ListWorldDecorInventoryItemPlacements.ts';

export interface ListWorldDecorInventoryItem {
  key: string;
  value: string;
  /**
   * `key:value`, the Decor Shop's `item` and the editors' id.
   */
  pair: string;
  name: string;
  sku?: string | null;
  surface: ListWorldDecorInventoryItemSurfaceEnum;
  /**
   * Placed per placement (a prop) rather than applied per space (a finish).
   */
  placeable: boolean;
  tint?: string | null;
  owned: number;
  placed: number;
  available: number;
  placements: Array<ListWorldDecorInventoryItemPlacements>;
  /**
   * Units a held NFT / COSM copy grants (world-kit/capability-decor.ts): placeable, not copies, never for sale.
   */
  granted: number;
  /**
   * The live copies, oldest first: edition numbers are the collectible part.
   */
  copies: Array<ListWorldDecorInventoryItemCopies>;
}

export enum ListWorldDecorInventoryItemSurfaceEnum {
  Home = 'home',
  Shop = 'shop',
  Street = 'street',
  Avatar = 'avatar',
  Stall = 'stall'
}

export function ListWorldDecorInventoryItemFromJSON(json: any): ListWorldDecorInventoryItem {
  return ListWorldDecorInventoryItemFromJSONTyped(json, false);
}

export function ListWorldDecorInventoryItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldDecorInventoryItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'value': json['value'],
    'pair': json['pair'],
    'name': json['name'],
    'sku': !exists(json, 'sku') ? undefined : json['sku'],
    'surface': json['surface'],
    'placeable': json['placeable'],
    'tint': !exists(json, 'tint') ? undefined : json['tint'],
    'owned': json['owned'],
    'placed': json['placed'],
    'available': json['available'],
    'placements': ((json['placements'] as Array<any>).map(ListWorldDecorInventoryItemPlacementsFromJSON)),
    'granted': json['granted'],
    'copies': ((json['copies'] as Array<any>).map(ListWorldDecorInventoryItemCopiesFromJSON)),
  };
}

export function ListWorldDecorInventoryItemToJSON(value?: ListWorldDecorInventoryItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'value': value.value,
    'pair': value.pair,
    'name': value.name,
    'sku': value.sku,
    'surface': value.surface,
    'placeable': value.placeable,
    'tint': value.tint,
    'owned': value.owned,
    'placed': value.placed,
    'available': value.available,
    'placements': ((value.placements as Array<any>).map(ListWorldDecorInventoryItemPlacementsToJSON)),
    'granted': value.granted,
    'copies': ((value.copies as Array<any>).map(ListWorldDecorInventoryItemCopiesToJSON)),
  };
}

