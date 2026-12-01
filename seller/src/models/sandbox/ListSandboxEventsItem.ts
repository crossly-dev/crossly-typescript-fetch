import { exists, mapValues } from '../../runtime.ts';
export interface ListSandboxEventsItem {
  id: string;
  verb: string;
  platform?: string | null;
  outcome: string;
  latencyMs: number;
  detail: { [key: string]: any; };
  createdAt: Date;
}

export function ListSandboxEventsItemFromJSON(json: any): ListSandboxEventsItem {
  return ListSandboxEventsItemFromJSONTyped(json, false);
}

export function ListSandboxEventsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSandboxEventsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'verb': json['verb'],
    'platform': !exists(json, 'platform') ? undefined : json['platform'],
    'outcome': json['outcome'],
    'latencyMs': json['latencyMs'],
    'detail': json['detail'],
    'createdAt': (new Date(json['createdAt'])),
  };
}

export function ListSandboxEventsItemToJSON(value?: ListSandboxEventsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'verb': value.verb,
    'platform': value.platform,
    'outcome': value.outcome,
    'latencyMs': value.latencyMs,
    'detail': value.detail,
    'createdAt': (value.createdAt.toISOString()),
  };
}

