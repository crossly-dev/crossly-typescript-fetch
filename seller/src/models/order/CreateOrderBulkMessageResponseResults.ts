import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderBulkMessageResponseResults {
  orderId: string;
  ok: boolean;
  /**
   * How it went: the order's channel, the existing conversation, or handed to the managing app.
   */
  via?: CreateOrderBulkMessageResponseResultsViaEnum;
  error?: string | null;
  code?: string | null;
}

export enum CreateOrderBulkMessageResponseResultsViaEnum {
  Order = 'order',
  Relay = 'relay',
  Conversation = 'conversation'
}

export function CreateOrderBulkMessageResponseResultsFromJSON(json: any): CreateOrderBulkMessageResponseResults {
  return CreateOrderBulkMessageResponseResultsFromJSONTyped(json, false);
}

export function CreateOrderBulkMessageResponseResultsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderBulkMessageResponseResults {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'orderId': json['orderId'],
    'ok': json['ok'],
    'via': !exists(json, 'via') ? undefined : json['via'],
    'error': !exists(json, 'error') ? undefined : json['error'],
    'code': !exists(json, 'code') ? undefined : json['code'],
  };
}

export function CreateOrderBulkMessageResponseResultsToJSON(value?: CreateOrderBulkMessageResponseResults | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'orderId': value.orderId,
    'ok': value.ok,
    'via': value.via,
    'error': value.error,
    'code': value.code,
  };
}

