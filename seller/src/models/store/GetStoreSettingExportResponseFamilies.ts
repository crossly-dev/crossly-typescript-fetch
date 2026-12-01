import { exists, mapValues } from '../../runtime.ts';
import {
  GetStoreSettingExportResponseFamiliesCurrency,
  GetStoreSettingExportResponseFamiliesCurrencyFromJSON,
  GetStoreSettingExportResponseFamiliesCurrencyFromJSONTyped,
  GetStoreSettingExportResponseFamiliesCurrencyToJSON,
} from './GetStoreSettingExportResponseFamiliesCurrency.ts';

export interface GetStoreSettingExportResponseFamilies {
  currency?: GetStoreSettingExportResponseFamiliesCurrency | null;
  shipping?: GetStoreSettingExportResponseFamiliesCurrency | null;
  automation?: GetStoreSettingExportResponseFamiliesCurrency | null;
  vacation?: GetStoreSettingExportResponseFamiliesCurrency | null;
  restock?: GetStoreSettingExportResponseFamiliesCurrency | null;
  listingDefaults?: GetStoreSettingExportResponseFamiliesCurrency | null;
  packingSlip?: GetStoreSettingExportResponseFamiliesCurrency | null;
  shippingProtection?: GetStoreSettingExportResponseFamiliesCurrency | null;
  channelInventory?: GetStoreSettingExportResponseFamiliesCurrency | null;
  priceRules?: GetStoreSettingExportResponseFamiliesCurrency | null;
  fieldRules?: GetStoreSettingExportResponseFamiliesCurrency | null;
  policies?: GetStoreSettingExportResponseFamiliesCurrency | null;
  detectedEvents?: GetStoreSettingExportResponseFamiliesCurrency | null;
  aiConfig?: GetStoreSettingExportResponseFamiliesCurrency | null;
  productFeeds?: GetStoreSettingExportResponseFamiliesCurrency | null;
  smartActions?: GetStoreSettingExportResponseFamiliesCurrency | null;
  externalSales?: GetStoreSettingExportResponseFamiliesCurrency | null;
  inventoryLabels?: GetStoreSettingExportResponseFamiliesCurrency | null;
}

export function GetStoreSettingExportResponseFamiliesFromJSON(json: any): GetStoreSettingExportResponseFamilies {
  return GetStoreSettingExportResponseFamiliesFromJSONTyped(json, false);
}

export function GetStoreSettingExportResponseFamiliesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStoreSettingExportResponseFamilies {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'currency': !exists(json, 'currency') ? undefined : GetStoreSettingExportResponseFamiliesCurrencyFromJSON(json['currency']),
    'shipping': !exists(json, 'shipping') ? undefined : GetStoreSettingExportResponseFamiliesCurrencyFromJSON(json['shipping']),
    'automation': !exists(json, 'automation') ? undefined : GetStoreSettingExportResponseFamiliesCurrencyFromJSON(json['automation']),
    'vacation': !exists(json, 'vacation') ? undefined : GetStoreSettingExportResponseFamiliesCurrencyFromJSON(json['vacation']),
    'restock': !exists(json, 'restock') ? undefined : GetStoreSettingExportResponseFamiliesCurrencyFromJSON(json['restock']),
    'listingDefaults': !exists(json, 'listing-defaults') ? undefined : GetStoreSettingExportResponseFamiliesCurrencyFromJSON(json['listing-defaults']),
    'packingSlip': !exists(json, 'packing-slip') ? undefined : GetStoreSettingExportResponseFamiliesCurrencyFromJSON(json['packing-slip']),
    'shippingProtection': !exists(json, 'shipping-protection') ? undefined : GetStoreSettingExportResponseFamiliesCurrencyFromJSON(json['shipping-protection']),
    'channelInventory': !exists(json, 'channel-inventory') ? undefined : GetStoreSettingExportResponseFamiliesCurrencyFromJSON(json['channel-inventory']),
    'priceRules': !exists(json, 'price-rules') ? undefined : GetStoreSettingExportResponseFamiliesCurrencyFromJSON(json['price-rules']),
    'fieldRules': !exists(json, 'field-rules') ? undefined : GetStoreSettingExportResponseFamiliesCurrencyFromJSON(json['field-rules']),
    'policies': !exists(json, 'policies') ? undefined : GetStoreSettingExportResponseFamiliesCurrencyFromJSON(json['policies']),
    'detectedEvents': !exists(json, 'detected-events') ? undefined : GetStoreSettingExportResponseFamiliesCurrencyFromJSON(json['detected-events']),
    'aiConfig': !exists(json, 'ai-config') ? undefined : GetStoreSettingExportResponseFamiliesCurrencyFromJSON(json['ai-config']),
    'productFeeds': !exists(json, 'product-feeds') ? undefined : GetStoreSettingExportResponseFamiliesCurrencyFromJSON(json['product-feeds']),
    'smartActions': !exists(json, 'smart-actions') ? undefined : GetStoreSettingExportResponseFamiliesCurrencyFromJSON(json['smart-actions']),
    'externalSales': !exists(json, 'external-sales') ? undefined : GetStoreSettingExportResponseFamiliesCurrencyFromJSON(json['external-sales']),
    'inventoryLabels': !exists(json, 'inventory-labels') ? undefined : GetStoreSettingExportResponseFamiliesCurrencyFromJSON(json['inventory-labels']),
  };
}

export function GetStoreSettingExportResponseFamiliesToJSON(value?: GetStoreSettingExportResponseFamilies | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'currency': GetStoreSettingExportResponseFamiliesCurrencyToJSON(value.currency),
    'shipping': GetStoreSettingExportResponseFamiliesCurrencyToJSON(value.shipping),
    'automation': GetStoreSettingExportResponseFamiliesCurrencyToJSON(value.automation),
    'vacation': GetStoreSettingExportResponseFamiliesCurrencyToJSON(value.vacation),
    'restock': GetStoreSettingExportResponseFamiliesCurrencyToJSON(value.restock),
    'listing-defaults': GetStoreSettingExportResponseFamiliesCurrencyToJSON(value.listingDefaults),
    'packing-slip': GetStoreSettingExportResponseFamiliesCurrencyToJSON(value.packingSlip),
    'shipping-protection': GetStoreSettingExportResponseFamiliesCurrencyToJSON(value.shippingProtection),
    'channel-inventory': GetStoreSettingExportResponseFamiliesCurrencyToJSON(value.channelInventory),
    'price-rules': GetStoreSettingExportResponseFamiliesCurrencyToJSON(value.priceRules),
    'field-rules': GetStoreSettingExportResponseFamiliesCurrencyToJSON(value.fieldRules),
    'policies': GetStoreSettingExportResponseFamiliesCurrencyToJSON(value.policies),
    'detected-events': GetStoreSettingExportResponseFamiliesCurrencyToJSON(value.detectedEvents),
    'ai-config': GetStoreSettingExportResponseFamiliesCurrencyToJSON(value.aiConfig),
    'product-feeds': GetStoreSettingExportResponseFamiliesCurrencyToJSON(value.productFeeds),
    'smart-actions': GetStoreSettingExportResponseFamiliesCurrencyToJSON(value.smartActions),
    'external-sales': GetStoreSettingExportResponseFamiliesCurrencyToJSON(value.externalSales),
    'inventory-labels': GetStoreSettingExportResponseFamiliesCurrencyToJSON(value.inventoryLabels),
  };
}

