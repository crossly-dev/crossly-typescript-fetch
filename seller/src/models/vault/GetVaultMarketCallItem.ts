import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketCallItem {
  id: string;
  kind: GetVaultMarketCallItemKindEnum;
  closedAt?: string | null;
  priceCents?: number | null;
  units: number;
}

export enum GetVaultMarketCallItemKindEnum {
  Daily = 'daily',
  Open = 'open',
  BuyIn = 'buy_in',
  SellOff = 'sell_off',
  Reopen = 'reopen',
  Periodic = 'periodic'
}

export function GetVaultMarketCallItemFromJSON(json: any): GetVaultMarketCallItem {
  return GetVaultMarketCallItemFromJSONTyped(json, false);
}

export function GetVaultMarketCallItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketCallItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'kind': json['kind'],
    'closedAt': !exists(json, 'closedAt') ? undefined : json['closedAt'],
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
    'units': json['units'],
  };
}

export function GetVaultMarketCallItemToJSON(value?: GetVaultMarketCallItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'kind': value.kind,
    'closedAt': value.closedAt,
    'priceCents': value.priceCents,
    'units': value.units,
  };
}

