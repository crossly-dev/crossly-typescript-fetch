import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerMonitorRequestQuery,
  CreateBuyerMonitorRequestQueryFromJSON,
  CreateBuyerMonitorRequestQueryFromJSONTyped,
  CreateBuyerMonitorRequestQueryToJSON,
} from './CreateBuyerMonitorRequestQuery.ts';

export interface CreateBuyerMonitorRequest {
  name: string;
  kind: CreateBuyerMonitorRequestKindEnum;
  query?: CreateBuyerMonitorRequestQuery;
  delivery?: CreateBuyerMonitorRequestDeliveryEnum;
  webhookUrl?: string;
}

export enum CreateBuyerMonitorRequestKindEnum {
  NewListing = 'new_listing',
  PriceDrop = 'price_drop',
  BackInStock = 'back_in_stock'
}/**
*/
export enum CreateBuyerMonitorRequestDeliveryEnum {
  Webhook = 'webhook',
  Poll = 'poll'
}

export function CreateBuyerMonitorRequestFromJSON(json: any): CreateBuyerMonitorRequest {
  return CreateBuyerMonitorRequestFromJSONTyped(json, false);
}

export function CreateBuyerMonitorRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerMonitorRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'kind': json['kind'],
    'query': !exists(json, 'query') ? undefined : CreateBuyerMonitorRequestQueryFromJSON(json['query']),
    'delivery': !exists(json, 'delivery') ? undefined : json['delivery'],
    'webhookUrl': !exists(json, 'webhookUrl') ? undefined : json['webhookUrl'],
  };
}

export function CreateBuyerMonitorRequestToJSON(value?: CreateBuyerMonitorRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'kind': value.kind,
    'query': CreateBuyerMonitorRequestQueryToJSON(value.query),
    'delivery': value.delivery,
    'webhookUrl': value.webhookUrl,
  };
}

