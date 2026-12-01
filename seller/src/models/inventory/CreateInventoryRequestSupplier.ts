import { exists, mapValues } from '../../runtime.ts';
/**
 * Where the item comes from (services/inventory-items/supplier.ts). Decides which marketplaces it may be
 * crossposted to; Crossly never orders from the supplier. null clears it.
 */
export interface CreateInventoryRequestSupplier {
  name: string;
  kind?: CreateInventoryRequestSupplierKindEnum;
  productUrl?: string | null;
  productId?: string | null;
  sku?: string | null;
  handlingTimeDays?: number | null;
  shipFromRegion?: string | null;
}

export enum CreateInventoryRequestSupplierKindEnum {
  Wholesale = 'wholesale',
  Retailer = 'retailer'
}

export function CreateInventoryRequestSupplierFromJSON(json: any): CreateInventoryRequestSupplier {
  return CreateInventoryRequestSupplierFromJSONTyped(json, false);
}

export function CreateInventoryRequestSupplierFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryRequestSupplier {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'kind': !exists(json, 'kind') ? undefined : json['kind'],
    'productUrl': !exists(json, 'productUrl') ? undefined : json['productUrl'],
    'productId': !exists(json, 'productId') ? undefined : json['productId'],
    'sku': !exists(json, 'sku') ? undefined : json['sku'],
    'handlingTimeDays': !exists(json, 'handlingTimeDays') ? undefined : json['handlingTimeDays'],
    'shipFromRegion': !exists(json, 'shipFromRegion') ? undefined : json['shipFromRegion'],
  };
}

export function CreateInventoryRequestSupplierToJSON(value?: CreateInventoryRequestSupplier | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'kind': value.kind,
    'productUrl': value.productUrl,
    'productId': value.productId,
    'sku': value.sku,
    'handlingTimeDays': value.handlingTimeDays,
    'shipFromRegion': value.shipFromRegion,
  };
}

