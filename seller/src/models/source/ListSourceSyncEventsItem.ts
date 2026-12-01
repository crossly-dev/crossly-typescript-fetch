import { exists, mapValues } from '../../runtime.ts';
export interface ListSourceSyncEventsItem {
  id: string;
  platform: string;
  trigger: string;
  topic?: string | null;
  sourceProductId?: string | null;
  outcome: string;
  fields?: Array<string> | null;
  listingId?: string | null;
  error?: string | null;
  createdAt: Date;
}

export function ListSourceSyncEventsItemFromJSON(json: any): ListSourceSyncEventsItem {
  return ListSourceSyncEventsItemFromJSONTyped(json, false);
}

export function ListSourceSyncEventsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSourceSyncEventsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'platform': json['platform'],
    'trigger': json['trigger'],
    'topic': !exists(json, 'topic') ? undefined : json['topic'],
    'sourceProductId': !exists(json, 'sourceProductId') ? undefined : json['sourceProductId'],
    'outcome': json['outcome'],
    'fields': !exists(json, 'fields') ? undefined : json['fields'],
    'listingId': !exists(json, 'listingId') ? undefined : json['listingId'],
    'error': !exists(json, 'error') ? undefined : json['error'],
    'createdAt': (new Date(json['createdAt'])),
  };
}

export function ListSourceSyncEventsItemToJSON(value?: ListSourceSyncEventsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'platform': value.platform,
    'trigger': value.trigger,
    'topic': value.topic,
    'sourceProductId': value.sourceProductId,
    'outcome': value.outcome,
    'fields': value.fields,
    'listingId': value.listingId,
    'error': value.error,
    'createdAt': (value.createdAt.toISOString()),
  };
}

