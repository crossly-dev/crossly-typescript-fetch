import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultReceiptResponseEvents {
  ref?: string | null;
  actor?: string | null;
  fromUserId?: string | null;
  toUserId?: string | null;
  seq: number;
  kind: string;
  status: string;
  holderHash: string;
  at: string;
  prevHash: string;
  hash: string;
}

export function GetVaultReceiptResponseEventsFromJSON(json: any): GetVaultReceiptResponseEvents {
  return GetVaultReceiptResponseEventsFromJSONTyped(json, false);
}

export function GetVaultReceiptResponseEventsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultReceiptResponseEvents {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ref': !exists(json, 'ref') ? undefined : json['ref'],
    'actor': !exists(json, 'actor') ? undefined : json['actor'],
    'fromUserId': !exists(json, 'fromUserId') ? undefined : json['fromUserId'],
    'toUserId': !exists(json, 'toUserId') ? undefined : json['toUserId'],
    'seq': json['seq'],
    'kind': json['kind'],
    'status': json['status'],
    'holderHash': json['holderHash'],
    'at': json['at'],
    'prevHash': json['prevHash'],
    'hash': json['hash'],
  };
}

export function GetVaultReceiptResponseEventsToJSON(value?: GetVaultReceiptResponseEvents | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ref': value.ref,
    'actor': value.actor,
    'fromUserId': value.fromUserId,
    'toUserId': value.toUserId,
    'seq': value.seq,
    'kind': value.kind,
    'status': value.status,
    'holderHash': value.holderHash,
    'at': value.at,
    'prevHash': value.prevHash,
    'hash': value.hash,
  };
}

