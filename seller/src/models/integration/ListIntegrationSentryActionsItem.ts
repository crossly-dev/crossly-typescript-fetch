import { exists, mapValues } from '../../runtime.ts';
export interface ListIntegrationSentryActionsItem {
  id: string;
  resource: string;
  action: string;
  status: string;
  alertTitle?: string | null;
  alertUrl?: string | null;
  result?: { [key: string]: any; } | null;
  createdAt: string;
  finishedAt?: string | null;
}

export function ListIntegrationSentryActionsItemFromJSON(json: any): ListIntegrationSentryActionsItem {
  return ListIntegrationSentryActionsItemFromJSONTyped(json, false);
}

export function ListIntegrationSentryActionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListIntegrationSentryActionsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'resource': json['resource'],
    'action': json['action'],
    'status': json['status'],
    'alertTitle': !exists(json, 'alertTitle') ? undefined : json['alertTitle'],
    'alertUrl': !exists(json, 'alertUrl') ? undefined : json['alertUrl'],
    'result': !exists(json, 'result') ? undefined : json['result'],
    'createdAt': json['createdAt'],
    'finishedAt': !exists(json, 'finishedAt') ? undefined : json['finishedAt'],
  };
}

export function ListIntegrationSentryActionsItemToJSON(value?: ListIntegrationSentryActionsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'resource': value.resource,
    'action': value.action,
    'status': value.status,
    'alertTitle': value.alertTitle,
    'alertUrl': value.alertUrl,
    'result': value.result,
    'createdAt': value.createdAt,
    'finishedAt': value.finishedAt,
  };
}

