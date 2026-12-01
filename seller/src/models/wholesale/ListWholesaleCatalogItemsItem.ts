import { exists, mapValues } from '../../runtime.ts';
import {
  ListWholesaleCatalogItemsItemOwn,
  ListWholesaleCatalogItemsItemOwnFromJSON,
  ListWholesaleCatalogItemsItemOwnFromJSONTyped,
  ListWholesaleCatalogItemsItemOwnToJSON,
} from './ListWholesaleCatalogItemsItemOwn.ts';
import {
  ListWholesaleCatalogItemsItemTerms,
  ListWholesaleCatalogItemsItemTermsFromJSON,
  ListWholesaleCatalogItemsItemTermsFromJSONTyped,
  ListWholesaleCatalogItemsItemTermsToJSON,
} from './ListWholesaleCatalogItemsItemTerms.ts';
import {
  UpdateWholesaleListingTierItem,
  UpdateWholesaleListingTierItemFromJSON,
  UpdateWholesaleListingTierItemFromJSONTyped,
  UpdateWholesaleListingTierItemToJSON,
} from './UpdateWholesaleListingTierItem.ts';

export interface ListWholesaleCatalogItemsItem {
  platformListingId: string;
  position: number;
  slug: string;
  title?: string | null;
  imageUrl?: string | null;
  sku?: string | null;
  priceCents?: number | null;
  quantityAvailable?: number | null;
  status: string;
  /**
   * Where the catalog sells it from: the listing's stock, or its units in the vault (§V7).
   */
  source: ListWholesaleCatalogItemsItemSourceEnum;
  /**
   * Units the vault can ship for it now.
   */
  vaultUnits: number;
  wholesalePriceCents?: number | null;
  minOrderQuantity?: number | null;
  casePack?: number | null;
  tiers: Array<UpdateWholesaleListingTierItem>;
  own: ListWholesaleCatalogItemsItemOwn;
  terms: ListWholesaleCatalogItemsItemTerms;
}

export enum ListWholesaleCatalogItemsItemSourceEnum {
  Vault = 'vault',
  Listing = 'listing'
}

export function ListWholesaleCatalogItemsItemFromJSON(json: any): ListWholesaleCatalogItemsItem {
  return ListWholesaleCatalogItemsItemFromJSONTyped(json, false);
}

export function ListWholesaleCatalogItemsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWholesaleCatalogItemsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platformListingId': json['platformListingId'],
    'position': json['position'],
    'slug': json['slug'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'sku': !exists(json, 'sku') ? undefined : json['sku'],
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
    'quantityAvailable': !exists(json, 'quantityAvailable') ? undefined : json['quantityAvailable'],
    'status': json['status'],
    'source': json['source'],
    'vaultUnits': json['vaultUnits'],
    'wholesalePriceCents': !exists(json, 'wholesalePriceCents') ? undefined : json['wholesalePriceCents'],
    'minOrderQuantity': !exists(json, 'minOrderQuantity') ? undefined : json['minOrderQuantity'],
    'casePack': !exists(json, 'casePack') ? undefined : json['casePack'],
    'tiers': ((json['tiers'] as Array<any>).map(UpdateWholesaleListingTierItemFromJSON)),
    'own': ListWholesaleCatalogItemsItemOwnFromJSON(json['own']),
    'terms': ListWholesaleCatalogItemsItemTermsFromJSON(json['terms']),
  };
}

export function ListWholesaleCatalogItemsItemToJSON(value?: ListWholesaleCatalogItemsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platformListingId': value.platformListingId,
    'position': value.position,
    'slug': value.slug,
    'title': value.title,
    'imageUrl': value.imageUrl,
    'sku': value.sku,
    'priceCents': value.priceCents,
    'quantityAvailable': value.quantityAvailable,
    'status': value.status,
    'source': value.source,
    'vaultUnits': value.vaultUnits,
    'wholesalePriceCents': value.wholesalePriceCents,
    'minOrderQuantity': value.minOrderQuantity,
    'casePack': value.casePack,
    'tiers': ((value.tiers as Array<any>).map(UpdateWholesaleListingTierItemToJSON)),
    'own': ListWholesaleCatalogItemsItemOwnToJSON(value.own),
    'terms': ListWholesaleCatalogItemsItemTermsToJSON(value.terms),
  };
}

