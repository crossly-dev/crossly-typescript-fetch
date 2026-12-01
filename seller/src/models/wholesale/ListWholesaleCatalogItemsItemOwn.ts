import { exists, mapValues } from '../../runtime.ts';
/**
 * 1120: the item's own cascade values (null = inherit).
 */
export interface ListWholesaleCatalogItemsItemOwn {
  moq?: number | null;
  casePack?: number | null;
  leadTimeDays?: number | null;
  verifiedOnly?: boolean | null;
  priceVisibility?: ListWholesaleCatalogItemsItemOwnPriceVisibilityEnum;
  returnPresetId?: string | null;
  paymentPresetId?: string | null;
  shippingPresetId?: string | null;
  orderMinCents?: number | null;
  maxPerOrder?: number | null;
  backorder?: ListWholesaleCatalogItemsItemOwnBackorderEnum;
  restockEta?: string | null;
}

export enum ListWholesaleCatalogItemsItemOwnPriceVisibilityEnum {
  Approved = 'approved',
  Everyone = 'everyone'
}/**
*/
export enum ListWholesaleCatalogItemsItemOwnBackorderEnum {
  Allow = 'allow',
  No = 'no',
  Preorder = 'preorder'
}

export function ListWholesaleCatalogItemsItemOwnFromJSON(json: any): ListWholesaleCatalogItemsItemOwn {
  return ListWholesaleCatalogItemsItemOwnFromJSONTyped(json, false);
}

export function ListWholesaleCatalogItemsItemOwnFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWholesaleCatalogItemsItemOwn {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'moq': !exists(json, 'moq') ? undefined : json['moq'],
    'casePack': !exists(json, 'casePack') ? undefined : json['casePack'],
    'leadTimeDays': !exists(json, 'leadTimeDays') ? undefined : json['leadTimeDays'],
    'verifiedOnly': !exists(json, 'verifiedOnly') ? undefined : json['verifiedOnly'],
    'priceVisibility': !exists(json, 'priceVisibility') ? undefined : json['priceVisibility'],
    'returnPresetId': !exists(json, 'returnPresetId') ? undefined : json['returnPresetId'],
    'paymentPresetId': !exists(json, 'paymentPresetId') ? undefined : json['paymentPresetId'],
    'shippingPresetId': !exists(json, 'shippingPresetId') ? undefined : json['shippingPresetId'],
    'orderMinCents': !exists(json, 'orderMinCents') ? undefined : json['orderMinCents'],
    'maxPerOrder': !exists(json, 'maxPerOrder') ? undefined : json['maxPerOrder'],
    'backorder': !exists(json, 'backorder') ? undefined : json['backorder'],
    'restockEta': !exists(json, 'restockEta') ? undefined : json['restockEta'],
  };
}

export function ListWholesaleCatalogItemsItemOwnToJSON(value?: ListWholesaleCatalogItemsItemOwn | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'moq': value.moq,
    'casePack': value.casePack,
    'leadTimeDays': value.leadTimeDays,
    'verifiedOnly': value.verifiedOnly,
    'priceVisibility': value.priceVisibility,
    'returnPresetId': value.returnPresetId,
    'paymentPresetId': value.paymentPresetId,
    'shippingPresetId': value.shippingPresetId,
    'orderMinCents': value.orderMinCents,
    'maxPerOrder': value.maxPerOrder,
    'backorder': value.backorder,
    'restockEta': value.restockEta,
  };
}

