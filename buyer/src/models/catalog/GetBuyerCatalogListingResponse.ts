import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerCatalogListingResponseDescriptionBlocksItem,
  GetBuyerCatalogListingResponseDescriptionBlocksItemFromJSON,
  GetBuyerCatalogListingResponseDescriptionBlocksItemFromJSONTyped,
  GetBuyerCatalogListingResponseDescriptionBlocksItemToJSON,
} from './GetBuyerCatalogListingResponseDescriptionBlocksItem.ts';
import {
  GetBuyerCatalogListingResponseTokenGate,
  GetBuyerCatalogListingResponseTokenGateFromJSON,
  GetBuyerCatalogListingResponseTokenGateFromJSONTyped,
  GetBuyerCatalogListingResponseTokenGateToJSON,
} from './GetBuyerCatalogListingResponseTokenGate.ts';
import {
  GetBuyerCatalogListingResponseVariants,
  GetBuyerCatalogListingResponseVariantsFromJSON,
  GetBuyerCatalogListingResponseVariantsFromJSONTyped,
  GetBuyerCatalogListingResponseVariantsToJSON,
} from './GetBuyerCatalogListingResponseVariants.ts';

export interface GetBuyerCatalogListingResponse {
  slug: string;
  title: string;
  description?: string | null;
  descriptionBlocks: Array<GetBuyerCatalogListingResponseDescriptionBlocksItem>;
  priceCents: number;
  compareAtCents?: number | null;
  currency: string;
  status: string;
  available: boolean;
  quantityAvailable: number;
  variants?: Array<GetBuyerCatalogListingResponseVariants> | null;
  condition?: string | null;
  brand?: string | null;
  size?: string | null;
  color?: Array<string> | null;
  categoryMain?: string | null;
  categorySub?: string | null;
  images: Array<string>;
  sellerUsername?: string | null;
  sellerDisplayName?: string | null;
  listedAt?: string | null;
  tokenGate?: GetBuyerCatalogListingResponseTokenGate | null;
}

export function GetBuyerCatalogListingResponseFromJSON(json: any): GetBuyerCatalogListingResponse {
  return GetBuyerCatalogListingResponseFromJSONTyped(json, false);
}

export function GetBuyerCatalogListingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCatalogListingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slug': json['slug'],
    'title': json['title'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'descriptionBlocks': ((json['descriptionBlocks'] as Array<any>).map(GetBuyerCatalogListingResponseDescriptionBlocksItemFromJSON)),
    'priceCents': json['priceCents'],
    'compareAtCents': !exists(json, 'compareAtCents') ? undefined : json['compareAtCents'],
    'currency': json['currency'],
    'status': json['status'],
    'available': json['available'],
    'quantityAvailable': json['quantityAvailable'],
    'variants': !exists(json, 'variants') ? undefined : (json['variants'] === null ? null : (json['variants'] as Array<any>).map(GetBuyerCatalogListingResponseVariantsFromJSON)),
    'condition': !exists(json, 'condition') ? undefined : json['condition'],
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'size': !exists(json, 'size') ? undefined : json['size'],
    'color': !exists(json, 'color') ? undefined : json['color'],
    'categoryMain': !exists(json, 'categoryMain') ? undefined : json['categoryMain'],
    'categorySub': !exists(json, 'categorySub') ? undefined : json['categorySub'],
    'images': json['images'],
    'sellerUsername': !exists(json, 'sellerUsername') ? undefined : json['sellerUsername'],
    'sellerDisplayName': !exists(json, 'sellerDisplayName') ? undefined : json['sellerDisplayName'],
    'listedAt': !exists(json, 'listedAt') ? undefined : json['listedAt'],
    'tokenGate': !exists(json, 'tokenGate') ? undefined : GetBuyerCatalogListingResponseTokenGateFromJSON(json['tokenGate']),
  };
}

export function GetBuyerCatalogListingResponseToJSON(value?: GetBuyerCatalogListingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slug': value.slug,
    'title': value.title,
    'description': value.description,
    'descriptionBlocks': ((value.descriptionBlocks as Array<any>).map(GetBuyerCatalogListingResponseDescriptionBlocksItemToJSON)),
    'priceCents': value.priceCents,
    'compareAtCents': value.compareAtCents,
    'currency': value.currency,
    'status': value.status,
    'available': value.available,
    'quantityAvailable': value.quantityAvailable,
    'variants': value.variants === undefined ? undefined : (value.variants === null ? null : (value.variants as Array<any>).map(GetBuyerCatalogListingResponseVariantsToJSON)),
    'condition': value.condition,
    'brand': value.brand,
    'size': value.size,
    'color': value.color,
    'categoryMain': value.categoryMain,
    'categorySub': value.categorySub,
    'images': value.images,
    'sellerUsername': value.sellerUsername,
    'sellerDisplayName': value.sellerDisplayName,
    'listedAt': value.listedAt,
    'tokenGate': GetBuyerCatalogListingResponseTokenGateToJSON(value.tokenGate),
  };
}

