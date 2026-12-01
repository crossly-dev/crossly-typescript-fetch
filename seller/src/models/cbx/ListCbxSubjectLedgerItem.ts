import { exists, mapValues } from '../../runtime.ts';
export interface ListCbxSubjectLedgerItem {
  id: string;
  deltaBaseUnits: string;
  kind: string;
  memo?: string | null;
  createdAt: Date;
}

export function ListCbxSubjectLedgerItemFromJSON(json: any): ListCbxSubjectLedgerItem {
  return ListCbxSubjectLedgerItemFromJSONTyped(json, false);
}

export function ListCbxSubjectLedgerItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCbxSubjectLedgerItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'deltaBaseUnits': json['deltaBaseUnits'],
    'kind': json['kind'],
    'memo': !exists(json, 'memo') ? undefined : json['memo'],
    'createdAt': (new Date(json['createdAt'])),
  };
}

export function ListCbxSubjectLedgerItemToJSON(value?: ListCbxSubjectLedgerItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'deltaBaseUnits': value.deltaBaseUnits,
    'kind': value.kind,
    'memo': value.memo,
    'createdAt': (value.createdAt.toISOString()),
  };
}

