import { exists, mapValues } from '../../runtime.ts';
export interface GetCustomerResponseOrders {
  id: string;
  platform: string;
  platformOrderId?: string | null;
  buyerUsername?: string | null;
  status: string;
  salePrice?: string | null;
  createdAt: Date;
}

export function GetCustomerResponseOrdersFromJSON(json: any): GetCustomerResponseOrders {
  return GetCustomerResponseOrdersFromJSONTyped(json, false);
}

export function GetCustomerResponseOrdersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCustomerResponseOrders {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'platform': json['platform'],
    'platformOrderId': !exists(json, 'platformOrderId') ? undefined : json['platformOrderId'],
    'buyerUsername': !exists(json, 'buyerUsername') ? undefined : json['buyerUsername'],
    'status': json['status'],
    'salePrice': !exists(json, 'salePrice') ? undefined : json['salePrice'],
    'createdAt': (new Date(json['createdAt'])),
  };
}

export function GetCustomerResponseOrdersToJSON(value?: GetCustomerResponseOrders | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'platform': value.platform,
    'platformOrderId': value.platformOrderId,
    'buyerUsername': value.buyerUsername,
    'status': value.status,
    'salePrice': value.salePrice,
    'createdAt': (value.createdAt.toISOString()),
  };
}

