import { exists, mapValues } from '../../runtime.ts';
export interface GetCustomerResolveResponseLastOrder {
  id: string;
  platform: string;
  title?: string | null;
  salePrice?: string | null;
  status: string;
  createdAt: string;
}

export function GetCustomerResolveResponseLastOrderFromJSON(json: any): GetCustomerResolveResponseLastOrder {
  return GetCustomerResolveResponseLastOrderFromJSONTyped(json, false);
}

export function GetCustomerResolveResponseLastOrderFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCustomerResolveResponseLastOrder {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'platform': json['platform'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'salePrice': !exists(json, 'salePrice') ? undefined : json['salePrice'],
    'status': json['status'],
    'createdAt': json['createdAt'],
  };
}

export function GetCustomerResolveResponseLastOrderToJSON(value?: GetCustomerResolveResponseLastOrder | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'platform': value.platform,
    'title': value.title,
    'salePrice': value.salePrice,
    'status': value.status,
    'createdAt': value.createdAt,
  };
}

