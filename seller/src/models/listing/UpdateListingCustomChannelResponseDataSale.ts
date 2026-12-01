import { exists, mapValues } from '../../runtime.ts';
export interface UpdateListingCustomChannelResponseDataSale {
  saleId: string;
  orderId: string;
  delistJobsCreated: number;
}

export function UpdateListingCustomChannelResponseDataSaleFromJSON(json: any): UpdateListingCustomChannelResponseDataSale {
  return UpdateListingCustomChannelResponseDataSaleFromJSONTyped(json, false);
}

export function UpdateListingCustomChannelResponseDataSaleFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateListingCustomChannelResponseDataSale {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'saleId': json['saleId'],
    'orderId': json['orderId'],
    'delistJobsCreated': json['delistJobsCreated'],
  };
}

export function UpdateListingCustomChannelResponseDataSaleToJSON(value?: UpdateListingCustomChannelResponseDataSale | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'saleId': value.saleId,
    'orderId': value.orderId,
    'delistJobsCreated': value.delistJobsCreated,
  };
}

