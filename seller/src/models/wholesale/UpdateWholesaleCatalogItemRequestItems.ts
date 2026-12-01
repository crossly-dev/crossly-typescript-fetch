import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWholesaleCatalogItemRequestItems {
  platformListingId: string;
  restockEta?: string | null;
  leadTimeDays?: number | null;
  verifiedOnly?: boolean | null;
  priceVisibility?: UpdateWholesaleCatalogItemRequestItemsPriceVisibilityEnum;
  returnPresetId?: string | null;
  paymentPresetId?: string | null;
  shippingPresetId?: string | null;
  maxPerOrder?: number | null;
  backorder?: UpdateWholesaleCatalogItemRequestItemsBackorderEnum;
  wholesalePriceCents?: number | null;
  minOrderQuantity?: number | null;
  casePack?: number | null;
}

export enum UpdateWholesaleCatalogItemRequestItemsPriceVisibilityEnum {
  Approved = 'approved',
  Everyone = 'everyone'
}/**
*/
export enum UpdateWholesaleCatalogItemRequestItemsBackorderEnum {
  Allow = 'allow',
  No = 'no',
  Preorder = 'preorder'
}

export function UpdateWholesaleCatalogItemRequestItemsFromJSON(json: any): UpdateWholesaleCatalogItemRequestItems {
  return UpdateWholesaleCatalogItemRequestItemsFromJSONTyped(json, false);
}

export function UpdateWholesaleCatalogItemRequestItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWholesaleCatalogItemRequestItems {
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
  };
}

export function UpdateWholesaleCatalogItemRequestItemsToJSON(value?: UpdateWholesaleCatalogItemRequestItems | null): any {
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
  };
}

