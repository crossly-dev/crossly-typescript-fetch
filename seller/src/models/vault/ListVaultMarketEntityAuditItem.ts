import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketEntityAuditItem {
  seq: number;
  prevHash: string;
  hash: string;
  at: string;
  kind: string;
  actorUserId?: string | null;
  accountId?: string | null;
  entityId?: string | null;
  apiKeyId?: string | null;
  ip?: string | null;
  sessionId?: string | null;
  source: string;
  refType?: string | null;
  refId?: string | null;
  detail?: { [key: string]: any; } | null;
}

export function ListVaultMarketEntityAuditItemFromJSON(json: any): ListVaultMarketEntityAuditItem {
  return ListVaultMarketEntityAuditItemFromJSONTyped(json, false);
}

export function ListVaultMarketEntityAuditItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketEntityAuditItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'seq': json['seq'],
    'prevHash': json['prevHash'],
    'hash': json['hash'],
    'at': json['at'],
    'kind': json['kind'],
    'actorUserId': !exists(json, 'actorUserId') ? undefined : json['actorUserId'],
    'accountId': !exists(json, 'accountId') ? undefined : json['accountId'],
    'entityId': !exists(json, 'entityId') ? undefined : json['entityId'],
    'apiKeyId': !exists(json, 'apiKeyId') ? undefined : json['apiKeyId'],
    'ip': !exists(json, 'ip') ? undefined : json['ip'],
    'sessionId': !exists(json, 'sessionId') ? undefined : json['sessionId'],
    'source': json['source'],
    'refType': !exists(json, 'refType') ? undefined : json['refType'],
    'refId': !exists(json, 'refId') ? undefined : json['refId'],
    'detail': !exists(json, 'detail') ? undefined : json['detail'],
  };
}

export function ListVaultMarketEntityAuditItemToJSON(value?: ListVaultMarketEntityAuditItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'seq': value.seq,
    'prevHash': value.prevHash,
    'hash': value.hash,
    'at': value.at,
    'kind': value.kind,
    'actorUserId': value.actorUserId,
    'accountId': value.accountId,
    'entityId': value.entityId,
    'apiKeyId': value.apiKeyId,
    'ip': value.ip,
    'sessionId': value.sessionId,
    'source': value.source,
    'refType': value.refType,
    'refId': value.refId,
    'detail': value.detail,
  };
}

