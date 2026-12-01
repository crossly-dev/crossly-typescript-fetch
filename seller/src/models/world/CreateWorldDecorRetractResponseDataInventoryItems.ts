import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldDecorRetractResponseDataInventoryItems {
  key: string;
  value: string;
  /**
   * `key:value`, the Decor Shop's `item` and the editors' id.
   */
  pair: string;
  name: string;
  sku?: string | null;
  surface: CreateWorldDecorRetractResponseDataInventoryItemsSurfaceEnum;
  /**
   * Placed per placement (a prop) rather than applied per space (a finish).
   */
  placeable: boolean;
  tint?: string | null;
  owned: number;
  placed: number;
  available: number;
  placements: Array<{ [key: string]: any; }>;
  /**
   * Units a held NFT / COSM copy grants (world-kit/capability-decor.ts): placeable, not copies, never for sale.
   */
  granted: number;
  /**
   * The live copies, oldest first: edition numbers are the collectible part.
   */
  copies: Array<{ [key: string]: any; }>;
}

export enum CreateWorldDecorRetractResponseDataInventoryItemsSurfaceEnum {
  Home = 'home',
  Shop = 'shop',
  Street = 'street',
  Avatar = 'avatar',
  Stall = 'stall'
}

export function CreateWorldDecorRetractResponseDataInventoryItemsFromJSON(json: any): CreateWorldDecorRetractResponseDataInventoryItems {
  return CreateWorldDecorRetractResponseDataInventoryItemsFromJSONTyped(json, false);
}

export function CreateWorldDecorRetractResponseDataInventoryItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldDecorRetractResponseDataInventoryItems {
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
    'placements': json['placements'],
    'granted': json['granted'],
    'copies': json['copies'],
  };
}

export function CreateWorldDecorRetractResponseDataInventoryItemsToJSON(value?: CreateWorldDecorRetractResponseDataInventoryItems | null): any {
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
    'placements': value.placements,
    'granted': value.granted,
    'copies': value.copies,
  };
}

