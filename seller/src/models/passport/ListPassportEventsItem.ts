import { exists, mapValues } from '../../runtime.ts';
export interface ListPassportEventsItem {
  id: string;
  kind: string;
  source: string;
  data: { [key: string]: any; };
  occurredAt: string;
}

export function ListPassportEventsItemFromJSON(json: any): ListPassportEventsItem {
  return ListPassportEventsItemFromJSONTyped(json, false);
}

export function ListPassportEventsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListPassportEventsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'kind': json['kind'],
    'source': json['source'],
    'data': json['data'],
    'occurredAt': json['occurredAt'],
  };
}

export function ListPassportEventsItemToJSON(value?: ListPassportEventsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'kind': value.kind,
    'source': value.source,
    'data': value.data,
    'occurredAt': value.occurredAt,
  };
}

