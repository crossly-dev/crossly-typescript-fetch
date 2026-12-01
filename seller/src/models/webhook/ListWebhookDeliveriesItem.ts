import { exists, mapValues } from '../../runtime.ts';
export interface ListWebhookDeliveriesItem {
  id: string;
  webhookId: string;
  userId: string;
  eventName: string;
  eventId: string;
  /**
   * pending (retrying) | succeeded | failed (attempts exhausted, or a refused URL).
   */
  status: string;
  attempts: number;
  lastStatusCode?: number | null;
  lastError?: string | null;
  /**
   * How long the last attempt took, request to answer or timeout (migration 1616).
   */
  durationMs?: number | null;
  /**
   * The delivery this one re-sends, when it is a redelivery.
   */
  redeliveryOf?: string | null;
  createdAt: Date;
  lastAttemptAt?: Date | null;
  deliveredAt?: Date | null;
}

export function ListWebhookDeliveriesItemFromJSON(json: any): ListWebhookDeliveriesItem {
  return ListWebhookDeliveriesItemFromJSONTyped(json, false);
}

export function ListWebhookDeliveriesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWebhookDeliveriesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'webhookId': json['webhookId'],
    'userId': json['userId'],
    'eventName': json['eventName'],
    'eventId': json['eventId'],
    'status': json['status'],
    'attempts': json['attempts'],
    'lastStatusCode': !exists(json, 'lastStatusCode') ? undefined : json['lastStatusCode'],
    'lastError': !exists(json, 'lastError') ? undefined : json['lastError'],
    'durationMs': !exists(json, 'durationMs') ? undefined : json['durationMs'],
    'redeliveryOf': !exists(json, 'redeliveryOf') ? undefined : json['redeliveryOf'],
    'createdAt': (new Date(json['createdAt'])),
    'lastAttemptAt': !exists(json, 'lastAttemptAt') ? undefined : (json['lastAttemptAt'] === null ? null : new Date(json['lastAttemptAt'])),
    'deliveredAt': !exists(json, 'deliveredAt') ? undefined : (json['deliveredAt'] === null ? null : new Date(json['deliveredAt'])),
  };
}

export function ListWebhookDeliveriesItemToJSON(value?: ListWebhookDeliveriesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'webhookId': value.webhookId,
    'userId': value.userId,
    'eventName': value.eventName,
    'eventId': value.eventId,
    'status': value.status,
    'attempts': value.attempts,
    'lastStatusCode': value.lastStatusCode,
    'lastError': value.lastError,
    'durationMs': value.durationMs,
    'redeliveryOf': value.redeliveryOf,
    'createdAt': (value.createdAt.toISOString()),
    'lastAttemptAt': value.lastAttemptAt === undefined ? undefined : (value.lastAttemptAt === null ? null : value.lastAttemptAt.toISOString()),
    'deliveredAt': value.deliveredAt === undefined ? undefined : (value.deliveredAt === null ? null : value.deliveredAt.toISOString()),
  };
}

