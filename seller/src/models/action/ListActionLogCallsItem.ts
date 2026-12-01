import { exists, mapValues } from '../../runtime.ts';
export interface ListActionLogCallsItem {
  id: string;
  correlationId: string;
  actionEventId?: string | null;
  userId?: string | null;
  platform: string;
  action: string;
  step?: number | null;
  method: string;
  /**
   * Platform HOST only — never the path.
   */
  host?: string | null;
  statusCode?: number | null;
  ok: boolean;
  latencyMs?: number | null;
  errorClass?: string | null;
  errorMessage?: string | null;
  proxyId?: string | null;
  recipeId?: string | null;
  createdAt: Date;
}

export function ListActionLogCallsItemFromJSON(json: any): ListActionLogCallsItem {
  return ListActionLogCallsItemFromJSONTyped(json, false);
}

export function ListActionLogCallsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListActionLogCallsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'correlationId': json['correlationId'],
    'actionEventId': !exists(json, 'actionEventId') ? undefined : json['actionEventId'],
    'userId': !exists(json, 'userId') ? undefined : json['userId'],
    'platform': json['platform'],
    'action': json['action'],
    'step': !exists(json, 'step') ? undefined : json['step'],
    'method': json['method'],
    'host': !exists(json, 'host') ? undefined : json['host'],
    'statusCode': !exists(json, 'statusCode') ? undefined : json['statusCode'],
    'ok': json['ok'],
    'latencyMs': !exists(json, 'latencyMs') ? undefined : json['latencyMs'],
    'errorClass': !exists(json, 'errorClass') ? undefined : json['errorClass'],
    'errorMessage': !exists(json, 'errorMessage') ? undefined : json['errorMessage'],
    'proxyId': !exists(json, 'proxyId') ? undefined : json['proxyId'],
    'recipeId': !exists(json, 'recipeId') ? undefined : json['recipeId'],
    'createdAt': (new Date(json['createdAt'])),
  };
}

export function ListActionLogCallsItemToJSON(value?: ListActionLogCallsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'correlationId': value.correlationId,
    'actionEventId': value.actionEventId,
    'userId': value.userId,
    'platform': value.platform,
    'action': value.action,
    'step': value.step,
    'method': value.method,
    'host': value.host,
    'statusCode': value.statusCode,
    'ok': value.ok,
    'latencyMs': value.latencyMs,
    'errorClass': value.errorClass,
    'errorMessage': value.errorMessage,
    'proxyId': value.proxyId,
    'recipeId': value.recipeId,
    'createdAt': (value.createdAt.toISOString()),
  };
}

