import { exists, mapValues } from '../../runtime.ts';
export interface ListCbxAdCreditLedgerItem {
  id: string;
  deltaCents: number;
  kind: string;
  baseUnitsPaid?: string | null;
  centsPerToken?: number | null;
  txSig?: string | null;
  externalId?: string | null;
  memo?: string | null;
  createdAt: string;
}

export function ListCbxAdCreditLedgerItemFromJSON(json: any): ListCbxAdCreditLedgerItem {
  return ListCbxAdCreditLedgerItemFromJSONTyped(json, false);
}

export function ListCbxAdCreditLedgerItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCbxAdCreditLedgerItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'deltaCents': json['deltaCents'],
    'kind': json['kind'],
    'baseUnitsPaid': !exists(json, 'baseUnitsPaid') ? undefined : json['baseUnitsPaid'],
    'centsPerToken': !exists(json, 'centsPerToken') ? undefined : json['centsPerToken'],
    'txSig': !exists(json, 'txSig') ? undefined : json['txSig'],
    'externalId': !exists(json, 'externalId') ? undefined : json['externalId'],
    'memo': !exists(json, 'memo') ? undefined : json['memo'],
    'createdAt': json['createdAt'],
  };
}

export function ListCbxAdCreditLedgerItemToJSON(value?: ListCbxAdCreditLedgerItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'deltaCents': value.deltaCents,
    'kind': value.kind,
    'baseUnitsPaid': value.baseUnitsPaid,
    'centsPerToken': value.centsPerToken,
    'txSig': value.txSig,
    'externalId': value.externalId,
    'memo': value.memo,
    'createdAt': value.createdAt,
  };
}

