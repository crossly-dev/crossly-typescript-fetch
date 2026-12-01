import { exists, mapValues } from '../../runtime.ts';
export interface GetIntegrationSlackResponseInstallationsNotify {
  sale: boolean;
  message: boolean;
  offer: boolean;
  disconnected: boolean;
  publishFailed: boolean;
  stock: boolean;
  orderShipped: boolean;
  listingPublished: boolean;
}

export function GetIntegrationSlackResponseInstallationsNotifyFromJSON(json: any): GetIntegrationSlackResponseInstallationsNotify {
  return GetIntegrationSlackResponseInstallationsNotifyFromJSONTyped(json, false);
}

export function GetIntegrationSlackResponseInstallationsNotifyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetIntegrationSlackResponseInstallationsNotify {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sale': json['sale'],
    'message': json['message'],
    'offer': json['offer'],
    'disconnected': json['disconnected'],
    'publishFailed': json['publish_failed'],
    'stock': json['stock'],
    'orderShipped': json['order_shipped'],
    'listingPublished': json['listing_published'],
  };
}

export function GetIntegrationSlackResponseInstallationsNotifyToJSON(value?: GetIntegrationSlackResponseInstallationsNotify | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sale': value.sale,
    'message': value.message,
    'offer': value.offer,
    'disconnected': value.disconnected,
    'publish_failed': value.publishFailed,
    'stock': value.stock,
    'order_shipped': value.orderShipped,
    'listing_published': value.listingPublished,
  };
}

