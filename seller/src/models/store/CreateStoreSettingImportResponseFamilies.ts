import { exists, mapValues } from '../../runtime.ts';
export interface CreateStoreSettingImportResponseFamilies {
  family: CreateStoreSettingImportResponseFamiliesFamilyEnum;
  /**
   * Kept once per account: every store already uses it, nothing to copy.
   */
  shared: boolean;
  add: number;
  overwrite: number;
  skip: number;
  remove: number;
}

export enum CreateStoreSettingImportResponseFamiliesFamilyEnum {
  Currency = 'currency',
  Shipping = 'shipping',
  Automation = 'automation',
  Vacation = 'vacation',
  Restock = 'restock',
  ListingDefaults = 'listing-defaults',
  PackingSlip = 'packing-slip',
  ShippingProtection = 'shipping-protection',
  ChannelInventory = 'channel-inventory',
  PriceRules = 'price-rules',
  FieldRules = 'field-rules',
  Policies = 'policies',
  DetectedEvents = 'detected-events',
  AiConfig = 'ai-config',
  ProductFeeds = 'product-feeds',
  SmartActions = 'smart-actions',
  ExternalSales = 'external-sales',
  InventoryLabels = 'inventory-labels'
}

export function CreateStoreSettingImportResponseFamiliesFromJSON(json: any): CreateStoreSettingImportResponseFamilies {
  return CreateStoreSettingImportResponseFamiliesFromJSONTyped(json, false);
}

export function CreateStoreSettingImportResponseFamiliesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStoreSettingImportResponseFamilies {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'family': json['family'],
    'shared': json['shared'],
    'add': json['add'],
    'overwrite': json['overwrite'],
    'skip': json['skip'],
    'remove': json['remove'],
  };
}

export function CreateStoreSettingImportResponseFamiliesToJSON(value?: CreateStoreSettingImportResponseFamilies | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'family': value.family,
    'shared': value.shared,
    'add': value.add,
    'overwrite': value.overwrite,
    'skip': value.skip,
    'remove': value.remove,
  };
}

