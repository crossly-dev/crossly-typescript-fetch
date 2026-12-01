import { exists, mapValues } from '../../runtime.ts';
export interface ListCrmIntegrationLogsItem {
  id: string;
  customerHandle: string;
  status: string;
  externalId?: string | null;
  errorMessage?: string | null;
  retryCount: number;
  requestPayload?: string | null;
  responseBody?: string | null;
  sentAt?: Date | null;
  createdAt: Date;
}

export function ListCrmIntegrationLogsItemFromJSON(json: any): ListCrmIntegrationLogsItem {
  return ListCrmIntegrationLogsItemFromJSONTyped(json, false);
}

export function ListCrmIntegrationLogsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCrmIntegrationLogsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'customerHandle': json['customerHandle'],
    'status': json['status'],
    'externalId': !exists(json, 'externalId') ? undefined : json['externalId'],
    'errorMessage': !exists(json, 'errorMessage') ? undefined : json['errorMessage'],
    'retryCount': json['retryCount'],
    'requestPayload': !exists(json, 'requestPayload') ? undefined : json['requestPayload'],
    'responseBody': !exists(json, 'responseBody') ? undefined : json['responseBody'],
    'sentAt': !exists(json, 'sentAt') ? undefined : (json['sentAt'] === null ? null : new Date(json['sentAt'])),
    'createdAt': (new Date(json['createdAt'])),
  };
}

export function ListCrmIntegrationLogsItemToJSON(value?: ListCrmIntegrationLogsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'customerHandle': value.customerHandle,
    'status': value.status,
    'externalId': value.externalId,
    'errorMessage': value.errorMessage,
    'retryCount': value.retryCount,
    'requestPayload': value.requestPayload,
    'responseBody': value.responseBody,
    'sentAt': value.sentAt === undefined ? undefined : (value.sentAt === null ? null : value.sentAt.toISOString()),
    'createdAt': (value.createdAt.toISOString()),
  };
}

