import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketAdlEventsItem {
  id: string;
  /**
   * 'unit' = closed at the bankruptcy price against an opposite position; 'cash' = a settlement-time loss covered from a profit.
   */
  kind: ListVaultMarketAdlEventsItemKindEnum;
  bookKey: string;
  /**
   * 'bankrupt' = your position went under water; 'counterparty' = yours was first in line.
   */
  role: ListVaultMarketAdlEventsItemRoleEnum;
  side: ListVaultMarketAdlEventsItemSideEnum;
  positionId: string;
  priceCents: number;
  units: number;
  cents: number;
  markCents: number;
  status: string;
  createdAt: string;
  settledAt?: string | null;
}

export enum ListVaultMarketAdlEventsItemKindEnum {
  Cash = 'cash',
  Unit = 'unit'
}/**
*/
export enum ListVaultMarketAdlEventsItemRoleEnum {
  Bankrupt = 'bankrupt',
  Counterparty = 'counterparty'
}/**
*/
export enum ListVaultMarketAdlEventsItemSideEnum {
  Short = 'short',
  Long = 'long'
}

export function ListVaultMarketAdlEventsItemFromJSON(json: any): ListVaultMarketAdlEventsItem {
  return ListVaultMarketAdlEventsItemFromJSONTyped(json, false);
}

export function ListVaultMarketAdlEventsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketAdlEventsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'kind': json['kind'],
    'bookKey': json['bookKey'],
    'role': json['role'],
    'side': json['side'],
    'positionId': json['positionId'],
    'priceCents': json['priceCents'],
    'units': json['units'],
    'cents': json['cents'],
    'markCents': json['markCents'],
    'status': json['status'],
    'createdAt': json['createdAt'],
    'settledAt': !exists(json, 'settledAt') ? undefined : json['settledAt'],
  };
}

export function ListVaultMarketAdlEventsItemToJSON(value?: ListVaultMarketAdlEventsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'kind': value.kind,
    'bookKey': value.bookKey,
    'role': value.role,
    'side': value.side,
    'positionId': value.positionId,
    'priceCents': value.priceCents,
    'units': value.units,
    'cents': value.cents,
    'markCents': value.markCents,
    'status': value.status,
    'createdAt': value.createdAt,
    'settledAt': value.settledAt,
  };
}

