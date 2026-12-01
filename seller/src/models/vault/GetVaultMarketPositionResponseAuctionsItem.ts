import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketPositionResponseAuctionsItem {
  id: string;
  status: string;
  kind: GetVaultMarketPositionResponseAuctionsItemKindEnum;
  endsAt: Date;
  reason: string;
  startedAt: Date;
  priceCents: any | null;
  checkedAt?: Date | null;
  tradeId?: string | null;
  bidId?: string | null;
  askId?: string | null;
  vaultItemId?: string | null;
  positionId: string;
  markCents: any | null;
  settledAt?: Date | null;
}

export enum GetVaultMarketPositionResponseAuctionsItemKindEnum {
  BuyIn = 'buy_in',
  SellOff = 'sell_off'
}

export function GetVaultMarketPositionResponseAuctionsItemFromJSON(json: any): GetVaultMarketPositionResponseAuctionsItem {
  return GetVaultMarketPositionResponseAuctionsItemFromJSONTyped(json, false);
}

export function GetVaultMarketPositionResponseAuctionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPositionResponseAuctionsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'status': json['status'],
    'kind': json['kind'],
    'endsAt': (new Date(json['endsAt'])),
    'reason': json['reason'],
    'startedAt': (new Date(json['startedAt'])),
    'priceCents': json['priceCents'],
    'checkedAt': !exists(json, 'checkedAt') ? undefined : (json['checkedAt'] === null ? null : new Date(json['checkedAt'])),
    'tradeId': !exists(json, 'tradeId') ? undefined : json['tradeId'],
    'bidId': !exists(json, 'bidId') ? undefined : json['bidId'],
    'askId': !exists(json, 'askId') ? undefined : json['askId'],
    'vaultItemId': !exists(json, 'vaultItemId') ? undefined : json['vaultItemId'],
    'positionId': json['positionId'],
    'markCents': json['markCents'],
    'settledAt': !exists(json, 'settledAt') ? undefined : (json['settledAt'] === null ? null : new Date(json['settledAt'])),
  };
}

export function GetVaultMarketPositionResponseAuctionsItemToJSON(value?: GetVaultMarketPositionResponseAuctionsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'status': value.status,
    'kind': value.kind,
    'endsAt': (value.endsAt.toISOString()),
    'reason': value.reason,
    'startedAt': (value.startedAt.toISOString()),
    'priceCents': value.priceCents,
    'checkedAt': value.checkedAt === undefined ? undefined : (value.checkedAt === null ? null : value.checkedAt.toISOString()),
    'tradeId': value.tradeId,
    'bidId': value.bidId,
    'askId': value.askId,
    'vaultItemId': value.vaultItemId,
    'positionId': value.positionId,
    'markCents': value.markCents,
    'settledAt': value.settledAt === undefined ? undefined : (value.settledAt === null ? null : value.settledAt.toISOString()),
  };
}

