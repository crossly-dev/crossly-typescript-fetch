import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldDecorCatalogueItemBuyWithItem,
  ListWorldDecorCatalogueItemBuyWithItemFromJSON,
  ListWorldDecorCatalogueItemBuyWithItemFromJSONTyped,
  ListWorldDecorCatalogueItemBuyWithItemToJSON,
} from './ListWorldDecorCatalogueItemBuyWithItem.ts';

export interface ListWorldDecorCatalogueItem {
  id: string;
  sku: string;
  name: string;
  description?: string | null;
  surface: ListWorldDecorCatalogueItemSurfaceEnum;
  slot: string;
  tier: string;
  /**
   * Dollar price, paid in CBX at spot. Premium only.
   */
  priceCents?: number | null;
  /**
   * COSM price as a base-unit STRING, earned only.
   */
  priceBaseUnits?: string | null;
  maxSupply?: number | null;
  mintedCount: number;
  /**
   * Editions left, or null when unlimited.
   */
  remaining?: number | null;
  soldOut: boolean;
  previewImageUrl?: string | null;
  /**
   * 2D swatch colour from the shared vocabulary or the row's mesh params.
   */
  tint?: string | null;
  /**
   * Generative profile (scripts/models/), when the item is a mesh; the web
   * previews `/models/<meshProfile>.glb` in 3D when one is published.
   */
  meshProfile?: string | null;
  unlocksKey?: string | null;
  unlocksValue?: string | null;
  /**
   * User-generated (has a designer), as opposed to first-party.
   */
  ugc: boolean;
  /**
   * How this SKU is bought on crossly.net. Empty = not purchasable.
   */
  buyWith: Array<ListWorldDecorCatalogueItemBuyWithItem>;
  owned: boolean;
  /**
   * Live copies held (decor is a quantity: each copy is one placement / one space).
   */
  ownedCount: number;
  /**
   * The most one purchase may take now: min(10, editions left). 0 when sold out.
   */
  maxPerBuy: number;
  ownershipId?: string | null;
  editionNumber?: number | null;
}

export enum ListWorldDecorCatalogueItemSurfaceEnum {
  Home = 'home',
  Shop = 'shop',
  Street = 'street',
  Avatar = 'avatar',
  Stall = 'stall'
}

export function ListWorldDecorCatalogueItemFromJSON(json: any): ListWorldDecorCatalogueItem {
  return ListWorldDecorCatalogueItemFromJSONTyped(json, false);
}

export function ListWorldDecorCatalogueItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldDecorCatalogueItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'sku': json['sku'],
    'name': json['name'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'surface': json['surface'],
    'slot': json['slot'],
    'tier': json['tier'],
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
    'priceBaseUnits': !exists(json, 'priceBaseUnits') ? undefined : json['priceBaseUnits'],
    'maxSupply': !exists(json, 'maxSupply') ? undefined : json['maxSupply'],
    'mintedCount': json['mintedCount'],
    'remaining': !exists(json, 'remaining') ? undefined : json['remaining'],
    'soldOut': json['soldOut'],
    'previewImageUrl': !exists(json, 'previewImageUrl') ? undefined : json['previewImageUrl'],
    'tint': !exists(json, 'tint') ? undefined : json['tint'],
    'meshProfile': !exists(json, 'meshProfile') ? undefined : json['meshProfile'],
    'unlocksKey': !exists(json, 'unlocksKey') ? undefined : json['unlocksKey'],
    'unlocksValue': !exists(json, 'unlocksValue') ? undefined : json['unlocksValue'],
    'ugc': json['ugc'],
    'buyWith': ((json['buyWith'] as Array<any>).map(ListWorldDecorCatalogueItemBuyWithItemFromJSON)),
    'owned': json['owned'],
    'ownedCount': json['ownedCount'],
    'maxPerBuy': json['maxPerBuy'],
    'ownershipId': !exists(json, 'ownershipId') ? undefined : json['ownershipId'],
    'editionNumber': !exists(json, 'editionNumber') ? undefined : json['editionNumber'],
  };
}

export function ListWorldDecorCatalogueItemToJSON(value?: ListWorldDecorCatalogueItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'sku': value.sku,
    'name': value.name,
    'description': value.description,
    'surface': value.surface,
    'slot': value.slot,
    'tier': value.tier,
    'priceCents': value.priceCents,
    'priceBaseUnits': value.priceBaseUnits,
    'maxSupply': value.maxSupply,
    'mintedCount': value.mintedCount,
    'remaining': value.remaining,
    'soldOut': value.soldOut,
    'previewImageUrl': value.previewImageUrl,
    'tint': value.tint,
    'meshProfile': value.meshProfile,
    'unlocksKey': value.unlocksKey,
    'unlocksValue': value.unlocksValue,
    'ugc': value.ugc,
    'buyWith': ((value.buyWith as Array<any>).map(ListWorldDecorCatalogueItemBuyWithItemToJSON)),
    'owned': value.owned,
    'ownedCount': value.ownedCount,
    'maxPerBuy': value.maxPerBuy,
    'ownershipId': value.ownershipId,
    'editionNumber': value.editionNumber,
  };
}

