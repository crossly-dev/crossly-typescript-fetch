import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingRequestSupplier {
  name: string;
  kind?: CreateListingRequestSupplierKindEnum;
  productUrl?: string | null;
  productId?: string | null;
  sku?: string | null;
  handlingTimeDays?: number | null;
  shipFromRegion?: string | null;
}

export enum CreateListingRequestSupplierKindEnum {
  Wholesale = 'wholesale',
  Retailer = 'retailer'
}

export function CreateListingRequestSupplierFromJSON(json: any): CreateListingRequestSupplier {
  return CreateListingRequestSupplierFromJSONTyped(json, false);
}

export function CreateListingRequestSupplierFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingRequestSupplier {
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

export function CreateListingRequestSupplierToJSON(value?: CreateListingRequestSupplier | null): any {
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

