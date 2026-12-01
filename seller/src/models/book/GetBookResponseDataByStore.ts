import { exists, mapValues } from '../../runtime.ts';
export interface GetBookResponseDataByStore {
  storeId: string;
  name: string;
  isDefault: boolean;
  sales: number;
  grossCents: number;
  refundsCents: number;
  /**
   * Marketplace fees plus app shares, as byMarketplace counts them.
   */
  feesCents: number;
  shippingCents: number;
  cogsCents: number;
  netCents: number;
}

export function GetBookResponseDataByStoreFromJSON(json: any): GetBookResponseDataByStore {
  return GetBookResponseDataByStoreFromJSONTyped(json, false);
}

export function GetBookResponseDataByStoreFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookResponseDataByStore {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'storeId': json['storeId'],
    'name': json['name'],
    'isDefault': json['isDefault'],
    'sales': json['sales'],
    'grossCents': json['grossCents'],
    'refundsCents': json['refundsCents'],
    'feesCents': json['feesCents'],
    'shippingCents': json['shippingCents'],
    'cogsCents': json['cogsCents'],
    'netCents': json['netCents'],
  };
}

export function GetBookResponseDataByStoreToJSON(value?: GetBookResponseDataByStore | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'storeId': value.storeId,
    'name': value.name,
    'isDefault': value.isDefault,
    'sales': value.sales,
    'grossCents': value.grossCents,
    'refundsCents': value.refundsCents,
    'feesCents': value.feesCents,
    'shippingCents': value.shippingCents,
    'cogsCents': value.cogsCents,
    'netCents': value.netCents,
  };
}

