import { exists, mapValues } from '../../runtime.ts';
export interface ListActionLogItemViewChildren {
  count: number;
  sample: Array<{ [key: string]: any; }>;
  href?: string | null;
}

export function ListActionLogItemViewChildrenFromJSON(json: any): ListActionLogItemViewChildren {
  return ListActionLogItemViewChildrenFromJSONTyped(json, false);
}

export function ListActionLogItemViewChildrenFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListActionLogItemViewChildren {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'count': json['count'],
    'sample': json['sample'],
    'href': !exists(json, 'href') ? undefined : json['href'],
  };
}

export function ListActionLogItemViewChildrenToJSON(value?: ListActionLogItemViewChildren | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'count': value.count,
    'sample': value.sample,
    'href': value.href,
  };
}

