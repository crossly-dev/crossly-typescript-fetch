import { exists, mapValues } from '../../runtime.ts';
import {
  GetWholesaleCatalogLineSheetResponseDataItemsTerms,
  GetWholesaleCatalogLineSheetResponseDataItemsTermsFromJSON,
  GetWholesaleCatalogLineSheetResponseDataItemsTermsFromJSONTyped,
  GetWholesaleCatalogLineSheetResponseDataItemsTermsToJSON,
} from './GetWholesaleCatalogLineSheetResponseDataItemsTerms.ts';
import {
  ListWholesaleCatalogItemsItemOwn,
  ListWholesaleCatalogItemsItemOwnFromJSON,
  ListWholesaleCatalogItemsItemOwnFromJSONTyped,
  ListWholesaleCatalogItemsItemOwnToJSON,
} from './ListWholesaleCatalogItemsItemOwn.ts';

export interface GetWholesaleCatalogLineSheetResponseDataItems {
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
  source: GetWholesaleCatalogLineSheetResponseDataItemsSourceEnum;
  /**
   * Units the vault can ship for it now.
   */
  vaultUnits: number;
  wholesalePriceCents?: number | null;
  minOrderQuantity?: number | null;
  casePack?: number | null;
  tiers: Array<{ [key: string]: any; }>;
  own: ListWholesaleCatalogItemsItemOwn;
  terms: GetWholesaleCatalogLineSheetResponseDataItemsTerms;
}

export enum GetWholesaleCatalogLineSheetResponseDataItemsSourceEnum {
  Vault = 'vault',
  Listing = 'listing'
}

export function GetWholesaleCatalogLineSheetResponseDataItemsFromJSON(json: any): GetWholesaleCatalogLineSheetResponseDataItems {
  return GetWholesaleCatalogLineSheetResponseDataItemsFromJSONTyped(json, false);
}

export function GetWholesaleCatalogLineSheetResponseDataItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWholesaleCatalogLineSheetResponseDataItems {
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
    'tiers': json['tiers'],
    'own': ListWholesaleCatalogItemsItemOwnFromJSON(json['own']),
    'terms': GetWholesaleCatalogLineSheetResponseDataItemsTermsFromJSON(json['terms']),
  };
}

export function GetWholesaleCatalogLineSheetResponseDataItemsToJSON(value?: GetWholesaleCatalogLineSheetResponseDataItems | null): any {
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
    'tiers': value.tiers,
    'own': ListWholesaleCatalogItemsItemOwnToJSON(value.own),
    'terms': GetWholesaleCatalogLineSheetResponseDataItemsTermsToJSON(value.terms),
  };
}

