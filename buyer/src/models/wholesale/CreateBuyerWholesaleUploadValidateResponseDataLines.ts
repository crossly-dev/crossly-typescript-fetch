import { exists, mapValues } from '../../runtime.ts';
import {
  BuyerWholesaleOrderSheetResponseDataLinesTerms,
  BuyerWholesaleOrderSheetResponseDataLinesTermsFromJSON,
  BuyerWholesaleOrderSheetResponseDataLinesTermsFromJSONTyped,
  BuyerWholesaleOrderSheetResponseDataLinesTermsToJSON,
} from '../common/BuyerWholesaleOrderSheetResponseDataLinesTerms.ts';
import {
  CreateBuyerWholesaleUploadValidateResponseDataLinesFlagsItem,
  CreateBuyerWholesaleUploadValidateResponseDataLinesFlagsItemFromJSON,
  CreateBuyerWholesaleUploadValidateResponseDataLinesFlagsItemFromJSONTyped,
  CreateBuyerWholesaleUploadValidateResponseDataLinesFlagsItemToJSON,
} from './CreateBuyerWholesaleUploadValidateResponseDataLinesFlagsItem.ts';

export interface CreateBuyerWholesaleUploadValidateResponseDataLines {
  platformListingId: string;
  listingVariantId?: string | null;
  variantName?: string | null;
  catalogId?: string | null;
  sellerUserId?: string | null;
  slug?: string | null;
  title?: string | null;
  imageUrl?: string | null;
  sku?: string | null;
  category?: string | null;
  quantity: number;
  /**
   * Today's unit price at this quantity; null when hidden or unavailable.
   */
  unitPriceCents?: number | null;
  pricesHidden: boolean;
  /**
   * Units buyable now; null = untracked.
   */
  stock?: number | null;
  available: boolean;
  terms: BuyerWholesaleOrderSheetResponseDataLinesTerms;
  flags: Array<CreateBuyerWholesaleUploadValidateResponseDataLinesFlagsItem>;
  fileLines: Array<number>;
}

export function CreateBuyerWholesaleUploadValidateResponseDataLinesFromJSON(json: any): CreateBuyerWholesaleUploadValidateResponseDataLines {
  return CreateBuyerWholesaleUploadValidateResponseDataLinesFromJSONTyped(json, false);
}

export function CreateBuyerWholesaleUploadValidateResponseDataLinesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerWholesaleUploadValidateResponseDataLines {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platformListingId': json['platformListingId'],
    'listingVariantId': !exists(json, 'listingVariantId') ? undefined : json['listingVariantId'],
    'variantName': !exists(json, 'variantName') ? undefined : json['variantName'],
    'catalogId': !exists(json, 'catalogId') ? undefined : json['catalogId'],
    'sellerUserId': !exists(json, 'sellerUserId') ? undefined : json['sellerUserId'],
    'slug': !exists(json, 'slug') ? undefined : json['slug'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'sku': !exists(json, 'sku') ? undefined : json['sku'],
    'category': !exists(json, 'category') ? undefined : json['category'],
    'quantity': json['quantity'],
    'unitPriceCents': !exists(json, 'unitPriceCents') ? undefined : json['unitPriceCents'],
    'pricesHidden': json['pricesHidden'],
    'stock': !exists(json, 'stock') ? undefined : json['stock'],
    'available': json['available'],
    'terms': BuyerWholesaleOrderSheetResponseDataLinesTermsFromJSON(json['terms']),
    'flags': ((json['flags'] as Array<any>).map(CreateBuyerWholesaleUploadValidateResponseDataLinesFlagsItemFromJSON)),
    'fileLines': json['fileLines'],
  };
}

export function CreateBuyerWholesaleUploadValidateResponseDataLinesToJSON(value?: CreateBuyerWholesaleUploadValidateResponseDataLines | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platformListingId': value.platformListingId,
    'listingVariantId': value.listingVariantId,
    'variantName': value.variantName,
    'catalogId': value.catalogId,
    'sellerUserId': value.sellerUserId,
    'slug': value.slug,
    'title': value.title,
    'imageUrl': value.imageUrl,
    'sku': value.sku,
    'category': value.category,
    'quantity': value.quantity,
    'unitPriceCents': value.unitPriceCents,
    'pricesHidden': value.pricesHidden,
    'stock': value.stock,
    'available': value.available,
    'terms': BuyerWholesaleOrderSheetResponseDataLinesTermsToJSON(value.terms),
    'flags': ((value.flags as Array<any>).map(CreateBuyerWholesaleUploadValidateResponseDataLinesFlagsItemToJSON)),
    'fileLines': value.fileLines,
  };
}

