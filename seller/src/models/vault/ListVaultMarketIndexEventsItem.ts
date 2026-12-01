import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketIndexEventsItem {
  id: string;
  index?: string | null;
  indexName?: string | null;
  kind: string;
  announcedAt: string;
  effectiveAt: string;
  methodVersion: string;
  reason?: string | null;
}

export function ListVaultMarketIndexEventsItemFromJSON(json: any): ListVaultMarketIndexEventsItem {
  return ListVaultMarketIndexEventsItemFromJSONTyped(json, false);
}

export function ListVaultMarketIndexEventsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketIndexEventsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'index': !exists(json, 'index') ? undefined : json['index'],
    'indexName': !exists(json, 'indexName') ? undefined : json['indexName'],
    'kind': json['kind'],
    'announcedAt': json['announcedAt'],
    'effectiveAt': json['effectiveAt'],
    'methodVersion': json['methodVersion'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
  };
}

export function ListVaultMarketIndexEventsItemToJSON(value?: ListVaultMarketIndexEventsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'index': value.index,
    'indexName': value.indexName,
    'kind': value.kind,
    'announcedAt': value.announcedAt,
    'effectiveAt': value.effectiveAt,
    'methodVersion': value.methodVersion,
    'reason': value.reason,
  };
}

