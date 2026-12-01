import { exists, mapValues } from '../../runtime.ts';
export interface UpdateVaultMarketSupplyDepositResponse {
  id: string;
  autoListBps?: number | null;
  lendWhenIdle: boolean;
  status: UpdateVaultMarketSupplyDepositResponseStatusEnum;
}

export enum UpdateVaultMarketSupplyDepositResponseStatusEnum {
  Stored = 'stored',
  Cancelled = 'cancelled',
  Listed = 'listed',
  Shipped = 'shipped',
  Inbound = 'inbound',
  SoldOnBook = 'sold_on_book',
  ChannelSold = 'channel_sold'
}

export function UpdateVaultMarketSupplyDepositResponseFromJSON(json: any): UpdateVaultMarketSupplyDepositResponse {
  return UpdateVaultMarketSupplyDepositResponseFromJSONTyped(json, false);
}

export function UpdateVaultMarketSupplyDepositResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateVaultMarketSupplyDepositResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'autoListBps': !exists(json, 'autoListBps') ? undefined : json['autoListBps'],
    'lendWhenIdle': json['lendWhenIdle'],
    'status': json['status'],
  };
}

export function UpdateVaultMarketSupplyDepositResponseToJSON(value?: UpdateVaultMarketSupplyDepositResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'autoListBps': value.autoListBps,
    'lendWhenIdle': value.lendWhenIdle,
    'status': value.status,
  };
}

