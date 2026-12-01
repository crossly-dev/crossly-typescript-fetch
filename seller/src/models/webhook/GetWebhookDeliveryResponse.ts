import { exists, mapValues } from '../../runtime.ts';
import {
  GetWebhookDeliveryResponseRequest,
  GetWebhookDeliveryResponseRequestFromJSON,
  GetWebhookDeliveryResponseRequestFromJSONTyped,
  GetWebhookDeliveryResponseRequestToJSON,
} from './GetWebhookDeliveryResponseRequest.ts';
import {
  GetWebhookDeliveryResponseResponse,
  GetWebhookDeliveryResponseResponseFromJSON,
  GetWebhookDeliveryResponseResponseFromJSONTyped,
  GetWebhookDeliveryResponseResponseToJSON,
} from './GetWebhookDeliveryResponseResponse.ts';

export interface GetWebhookDeliveryResponse {
  request: GetWebhookDeliveryResponseRequest;
  response: GetWebhookDeliveryResponseResponse;
  id: string;
  createdAt: Date;
  userId: string;
  status: string;
  deliveredAt?: Date | null;
  lastError?: string | null;
  attempts: number;
  lastAttemptAt?: Date | null;
  eventId: string;
  responseBody?: string | null;
  webhookId: string;
  eventName: string;
  lastStatusCode?: number | null;
  durationMs?: number | null;
  redeliveryOf?: string | null;
}

export function GetWebhookDeliveryResponseFromJSON(json: any): GetWebhookDeliveryResponse {
  return GetWebhookDeliveryResponseFromJSONTyped(json, false);
}

export function GetWebhookDeliveryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWebhookDeliveryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'request': GetWebhookDeliveryResponseRequestFromJSON(json['request']),
    'response': GetWebhookDeliveryResponseResponseFromJSON(json['response']),
    'id': json['id'],
    'createdAt': (new Date(json['createdAt'])),
    'userId': json['userId'],
    'status': json['status'],
    'deliveredAt': !exists(json, 'deliveredAt') ? undefined : (json['deliveredAt'] === null ? null : new Date(json['deliveredAt'])),
    'lastError': !exists(json, 'lastError') ? undefined : json['lastError'],
    'attempts': json['attempts'],
    'lastAttemptAt': !exists(json, 'lastAttemptAt') ? undefined : (json['lastAttemptAt'] === null ? null : new Date(json['lastAttemptAt'])),
    'eventId': json['eventId'],
    'responseBody': !exists(json, 'responseBody') ? undefined : json['responseBody'],
    'webhookId': json['webhookId'],
    'eventName': json['eventName'],
    'lastStatusCode': !exists(json, 'lastStatusCode') ? undefined : json['lastStatusCode'],
    'durationMs': !exists(json, 'durationMs') ? undefined : json['durationMs'],
    'redeliveryOf': !exists(json, 'redeliveryOf') ? undefined : json['redeliveryOf'],
  };
}

export function GetWebhookDeliveryResponseToJSON(value?: GetWebhookDeliveryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'request': GetWebhookDeliveryResponseRequestToJSON(value.request),
    'response': GetWebhookDeliveryResponseResponseToJSON(value.response),
    'id': value.id,
    'createdAt': (value.createdAt.toISOString()),
    'userId': value.userId,
    'status': value.status,
    'deliveredAt': value.deliveredAt === undefined ? undefined : (value.deliveredAt === null ? null : value.deliveredAt.toISOString()),
    'lastError': value.lastError,
    'attempts': value.attempts,
    'lastAttemptAt': value.lastAttemptAt === undefined ? undefined : (value.lastAttemptAt === null ? null : value.lastAttemptAt.toISOString()),
    'eventId': value.eventId,
    'responseBody': value.responseBody,
    'webhookId': value.webhookId,
    'eventName': value.eventName,
    'lastStatusCode': value.lastStatusCode,
    'durationMs': value.durationMs,
    'redeliveryOf': value.redeliveryOf,
  };
}

