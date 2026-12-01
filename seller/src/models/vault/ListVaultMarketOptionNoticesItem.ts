import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketOptionNoticesItem {
  id: string;
  kind: ListVaultMarketOptionNoticesItemKindEnum;
  text: string;
  positionId?: string | null;
  contractId: string;
  symbol?: string | null;
  qtyMilli: number;
  settleCents?: number | null;
  cashCents?: number | null;
  detail: { [key: string]: any; };
  at: string;
}

export enum ListVaultMarketOptionNoticesItemKindEnum {
  ExpiryWarning = 'expiry_warning',
  AutoClose = 'auto_close',
  Exercised = 'exercised',
  Assigned = 'assigned',
  Abandoned = 'abandoned',
  Rolled = 'rolled'
}

export function ListVaultMarketOptionNoticesItemFromJSON(json: any): ListVaultMarketOptionNoticesItem {
  return ListVaultMarketOptionNoticesItemFromJSONTyped(json, false);
}

export function ListVaultMarketOptionNoticesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketOptionNoticesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'kind': json['kind'],
    'text': json['text'],
    'positionId': !exists(json, 'positionId') ? undefined : json['positionId'],
    'contractId': json['contractId'],
    'symbol': !exists(json, 'symbol') ? undefined : json['symbol'],
    'qtyMilli': json['qtyMilli'],
    'settleCents': !exists(json, 'settleCents') ? undefined : json['settleCents'],
    'cashCents': !exists(json, 'cashCents') ? undefined : json['cashCents'],
    'detail': json['detail'],
    'at': json['at'],
  };
}

export function ListVaultMarketOptionNoticesItemToJSON(value?: ListVaultMarketOptionNoticesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'kind': value.kind,
    'text': value.text,
    'positionId': value.positionId,
    'contractId': value.contractId,
    'symbol': value.symbol,
    'qtyMilli': value.qtyMilli,
    'settleCents': value.settleCents,
    'cashCents': value.cashCents,
    'detail': value.detail,
    'at': value.at,
  };
}

