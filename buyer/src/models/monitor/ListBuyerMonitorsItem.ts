import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerMonitorsItem {
  active: boolean;
  pausedReason?: string | null;
  matchCount: number;
  lastCheckedAt?: string | null;
  lastMatchAt?: string | null;
  createdAt: string;
  webhookSecret?: string | null;
  id: string;
  name: string;
  kind: ListBuyerMonitorsItemKindEnum;
  delivery: ListBuyerMonitorsItemDeliveryEnum;
  webhookUrl?: string | null;
}

export enum ListBuyerMonitorsItemKindEnum {
  NewListing = 'new_listing',
  PriceDrop = 'price_drop',
  BackInStock = 'back_in_stock'
}/**
*/
export enum ListBuyerMonitorsItemDeliveryEnum {
  Webhook = 'webhook',
  Poll = 'poll'
}

export function ListBuyerMonitorsItemFromJSON(json: any): ListBuyerMonitorsItem {
  return ListBuyerMonitorsItemFromJSONTyped(json, false);
}

export function ListBuyerMonitorsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerMonitorsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'active': json['active'],
    'pausedReason': !exists(json, 'pausedReason') ? undefined : json['pausedReason'],
    'matchCount': json['matchCount'],
    'lastCheckedAt': !exists(json, 'lastCheckedAt') ? undefined : json['lastCheckedAt'],
    'lastMatchAt': !exists(json, 'lastMatchAt') ? undefined : json['lastMatchAt'],
    'createdAt': json['createdAt'],
    'webhookSecret': !exists(json, 'webhookSecret') ? undefined : json['webhookSecret'],
    'id': json['id'],
    'name': json['name'],
    'kind': json['kind'],
    'delivery': json['delivery'],
    'webhookUrl': !exists(json, 'webhookUrl') ? undefined : json['webhookUrl'],
  };
}

export function ListBuyerMonitorsItemToJSON(value?: ListBuyerMonitorsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'active': value.active,
    'pausedReason': value.pausedReason,
    'matchCount': value.matchCount,
    'lastCheckedAt': value.lastCheckedAt,
    'lastMatchAt': value.lastMatchAt,
    'createdAt': value.createdAt,
    'webhookSecret': value.webhookSecret,
    'id': value.id,
    'name': value.name,
    'kind': value.kind,
    'delivery': value.delivery,
    'webhookUrl': value.webhookUrl,
  };
}

