import { exists, mapValues } from '../../runtime.ts';
/**
 * 1120: every trade term resolved item → catalog → profile → default, each with its source.
 */
export interface GetWholesaleCatalogLineSheetResponseDataItemsTerms {
  moq: { [key: string]: any; };
  casePack: { [key: string]: any; };
  leadTimeDays: { [key: string]: any; };
  verifiedOnly: { [key: string]: any; };
  priceVisibility: { [key: string]: any; };
  returnPresetId: { [key: string]: any; };
  paymentPresetId: { [key: string]: any; };
  shippingPresetId: { [key: string]: any; };
  /**
   * Catalog → profile only: an order minimum is about the order, never one item.
   */
  orderMinCents: { [key: string]: any; };
  maxPerOrder: { [key: string]: any; };
  backorder: { [key: string]: any; };
  restockEta: { [key: string]: any; };
}

export function GetWholesaleCatalogLineSheetResponseDataItemsTermsFromJSON(json: any): GetWholesaleCatalogLineSheetResponseDataItemsTerms {
  return GetWholesaleCatalogLineSheetResponseDataItemsTermsFromJSONTyped(json, false);
}

export function GetWholesaleCatalogLineSheetResponseDataItemsTermsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWholesaleCatalogLineSheetResponseDataItemsTerms {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'moq': json['moq'],
    'casePack': json['casePack'],
    'leadTimeDays': json['leadTimeDays'],
    'verifiedOnly': json['verifiedOnly'],
    'priceVisibility': json['priceVisibility'],
    'returnPresetId': json['returnPresetId'],
    'paymentPresetId': json['paymentPresetId'],
    'shippingPresetId': json['shippingPresetId'],
    'orderMinCents': json['orderMinCents'],
    'maxPerOrder': json['maxPerOrder'],
    'backorder': json['backorder'],
    'restockEta': json['restockEta'],
  };
}

export function GetWholesaleCatalogLineSheetResponseDataItemsTermsToJSON(value?: GetWholesaleCatalogLineSheetResponseDataItemsTerms | null): any {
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

