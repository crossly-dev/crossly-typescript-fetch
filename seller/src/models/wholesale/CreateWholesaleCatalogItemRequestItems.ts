import { exists, mapValues } from '../../runtime.ts';
export interface CreateWholesaleCatalogItemRequestItems {
  platformListingId: string;
  restockEta?: string | null;
  leadTimeDays?: number | null;
  verifiedOnly?: boolean | null;
  priceVisibility?: CreateWholesaleCatalogItemRequestItemsPriceVisibilityEnum;
  returnPresetId?: string | null;
  paymentPresetId?: string | null;
  shippingPresetId?: string | null;
  maxPerOrder?: number | null;
  backorder?: CreateWholesaleCatalogItemRequestItemsBackorderEnum;
  wholesalePriceCents?: number | null;
  minOrderQuantity?: number | null;
  casePack?: number | null;
  source?: CreateWholesaleCatalogItemRequestItemsSourceEnum;
}

export enum CreateWholesaleCatalogItemRequestItemsPriceVisibilityEnum {
  Approved = 'approved',
  Everyone = 'everyone'
}/**
*/
export enum CreateWholesaleCatalogItemRequestItemsBackorderEnum {
  Allow = 'allow',
  No = 'no',
  Preorder = 'preorder'
}/**
*/
export enum CreateWholesaleCatalogItemRequestItemsSourceEnum {
  Vault = 'vault',
  Listing = 'listing'
}

export function CreateWholesaleCatalogItemRequestItemsFromJSON(json: any): CreateWholesaleCatalogItemRequestItems {
  return CreateWholesaleCatalogItemRequestItemsFromJSONTyped(json, false);
}

export function CreateWholesaleCatalogItemRequestItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleCatalogItemRequestItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platformListingId': json['platformListingId'],
    'restockEta': !exists(json, 'restockEta') ? undefined : json['restockEta'],
    'leadTimeDays': !exists(json, 'leadTimeDays') ? undefined : json['leadTimeDays'],
    'verifiedOnly': !exists(json, 'verifiedOnly') ? undefined : json['verifiedOnly'],
    'priceVisibility': !exists(json, 'priceVisibility') ? undefined : json['priceVisibility'],
    'returnPresetId': !exists(json, 'returnPresetId') ? undefined : json['returnPresetId'],
    'paymentPresetId': !exists(json, 'paymentPresetId') ? undefined : json['paymentPresetId'],
    'shippingPresetId': !exists(json, 'shippingPresetId') ? undefined : json['shippingPresetId'],
    'maxPerOrder': !exists(json, 'maxPerOrder') ? undefined : json['maxPerOrder'],
    'backorder': !exists(json, 'backorder') ? undefined : json['backorder'],
    'wholesalePriceCents': !exists(json, 'wholesalePriceCents') ? undefined : json['wholesalePriceCents'],
    'minOrderQuantity': !exists(json, 'minOrderQuantity') ? undefined : json['minOrderQuantity'],
    'casePack': !exists(json, 'casePack') ? undefined : json['casePack'],
    'source': !exists(json, 'source') ? undefined : json['source'],
  };
}

export function CreateWholesaleCatalogItemRequestItemsToJSON(value?: CreateWholesaleCatalogItemRequestItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platformListingId': value.platformListingId,
    'restockEta': value.restockEta,
    'leadTimeDays': value.leadTimeDays,
    'verifiedOnly': value.verifiedOnly,
    'priceVisibility': value.priceVisibility,
    'returnPresetId': value.returnPresetId,
    'paymentPresetId': value.paymentPresetId,
    'shippingPresetId': value.shippingPresetId,
    'maxPerOrder': value.maxPerOrder,
    'backorder': value.backorder,
    'wholesalePriceCents': value.wholesalePriceCents,
    'minOrderQuantity': value.minOrderQuantity,
    'casePack': value.casePack,
    'source': value.source,
  };
}

