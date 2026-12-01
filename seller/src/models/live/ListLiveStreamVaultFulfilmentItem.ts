import { exists, mapValues } from '../../runtime.ts';
export interface ListLiveStreamVaultFulfilmentItem {
  orderId: string;
  depositId: string;
  title?: string | null;
  state: ListLiveStreamVaultFulfilmentItemStateEnum;
  trackingCode?: string | null;
  soldAt?: string | null;
  shippedAt?: string | null;
}

export enum ListLiveStreamVaultFulfilmentItemStateEnum {
  Shipped = 'shipped',
  VaultShips = 'vault_ships',
  AwaitingPayment = 'awaiting_payment'
}

export function ListLiveStreamVaultFulfilmentItemFromJSON(json: any): ListLiveStreamVaultFulfilmentItem {
  return ListLiveStreamVaultFulfilmentItemFromJSONTyped(json, false);
}

export function ListLiveStreamVaultFulfilmentItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListLiveStreamVaultFulfilmentItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'orderId': json['orderId'],
    'depositId': json['depositId'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'state': json['state'],
    'trackingCode': !exists(json, 'trackingCode') ? undefined : json['trackingCode'],
    'soldAt': !exists(json, 'soldAt') ? undefined : json['soldAt'],
    'shippedAt': !exists(json, 'shippedAt') ? undefined : json['shippedAt'],
  };
}

export function ListLiveStreamVaultFulfilmentItemToJSON(value?: ListLiveStreamVaultFulfilmentItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'orderId': value.orderId,
    'depositId': value.depositId,
    'title': value.title,
    'state': value.state,
    'trackingCode': value.trackingCode,
    'soldAt': value.soldAt,
    'shippedAt': value.shippedAt,
  };
}

