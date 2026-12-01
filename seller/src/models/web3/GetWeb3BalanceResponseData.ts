import { exists, mapValues } from '../../runtime.ts';
import {
  GetWeb3BalanceResponseDataConnected,
  GetWeb3BalanceResponseDataConnectedFromJSON,
  GetWeb3BalanceResponseDataConnectedFromJSONTyped,
  GetWeb3BalanceResponseDataConnectedToJSON,
} from './GetWeb3BalanceResponseDataConnected.ts';
import {
  GetWeb3BalanceResponseDataCredit,
  GetWeb3BalanceResponseDataCreditFromJSON,
  GetWeb3BalanceResponseDataCreditFromJSONTyped,
  GetWeb3BalanceResponseDataCreditToJSON,
} from './GetWeb3BalanceResponseDataCredit.ts';
import {
  GetWeb3BalanceResponseDataTotals,
  GetWeb3BalanceResponseDataTotalsFromJSON,
  GetWeb3BalanceResponseDataTotalsFromJSONTyped,
  GetWeb3BalanceResponseDataTotalsToJSON,
} from './GetWeb3BalanceResponseDataTotals.ts';
import {
  GetWeb3BalanceResponseDataWallets,
  GetWeb3BalanceResponseDataWalletsFromJSON,
  GetWeb3BalanceResponseDataWalletsFromJSONTyped,
  GetWeb3BalanceResponseDataWalletsToJSON,
} from './GetWeb3BalanceResponseDataWallets.ts';

export interface GetWeb3BalanceResponseData {
  /**
   * False while CBX is not provisioned on this deployment; `reason` says why.
   */
  available: boolean;
  reason?: string | null;
  decimals: number;
  /**
   * A CBX mint exists, so wallets can hold it.
   */
  chainLive: boolean;
  credit: GetWeb3BalanceResponseDataCredit;
  connected: GetWeb3BalanceResponseDataConnected;
  wallets: Array<GetWeb3BalanceResponseDataWallets>;
  totals: GetWeb3BalanceResponseDataTotals;
}

export function GetWeb3BalanceResponseDataFromJSON(json: any): GetWeb3BalanceResponseData {
  return GetWeb3BalanceResponseDataFromJSONTyped(json, false);
}

export function GetWeb3BalanceResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3BalanceResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'available': json['available'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'decimals': json['decimals'],
    'chainLive': json['chainLive'],
    'credit': GetWeb3BalanceResponseDataCreditFromJSON(json['credit']),
    'connected': GetWeb3BalanceResponseDataConnectedFromJSON(json['connected']),
    'wallets': ((json['wallets'] as Array<any>).map(GetWeb3BalanceResponseDataWalletsFromJSON)),
    'totals': GetWeb3BalanceResponseDataTotalsFromJSON(json['totals']),
  };
}

export function GetWeb3BalanceResponseDataToJSON(value?: GetWeb3BalanceResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'available': value.available,
    'reason': value.reason,
    'decimals': value.decimals,
    'chainLive': value.chainLive,
    'credit': GetWeb3BalanceResponseDataCreditToJSON(value.credit),
    'connected': GetWeb3BalanceResponseDataConnectedToJSON(value.connected),
    'wallets': ((value.wallets as Array<any>).map(GetWeb3BalanceResponseDataWalletsToJSON)),
    'totals': GetWeb3BalanceResponseDataTotalsToJSON(value.totals),
  };
}

