import { exists, mapValues } from '../../runtime.ts';
import {
  GetWeb3WalletHoldingResponseDataChains,
  GetWeb3WalletHoldingResponseDataChainsFromJSON,
  GetWeb3WalletHoldingResponseDataChainsFromJSONTyped,
  GetWeb3WalletHoldingResponseDataChainsToJSON,
} from './GetWeb3WalletHoldingResponseDataChains.ts';
import {
  GetWeb3WalletHoldingResponseDataHoldings,
  GetWeb3WalletHoldingResponseDataHoldingsFromJSON,
  GetWeb3WalletHoldingResponseDataHoldingsFromJSONTyped,
  GetWeb3WalletHoldingResponseDataHoldingsToJSON,
} from './GetWeb3WalletHoldingResponseDataHoldings.ts';

export interface GetWeb3WalletHoldingResponseData {
  walletId: string;
  holdings: Array<GetWeb3WalletHoldingResponseDataHoldings>;
  chains: Array<GetWeb3WalletHoldingResponseDataChains>;
}

export function GetWeb3WalletHoldingResponseDataFromJSON(json: any): GetWeb3WalletHoldingResponseData {
  return GetWeb3WalletHoldingResponseDataFromJSONTyped(json, false);
}

export function GetWeb3WalletHoldingResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3WalletHoldingResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'walletId': json['walletId'],
    'holdings': ((json['holdings'] as Array<any>).map(GetWeb3WalletHoldingResponseDataHoldingsFromJSON)),
    'chains': ((json['chains'] as Array<any>).map(GetWeb3WalletHoldingResponseDataChainsFromJSON)),
  };
}

export function GetWeb3WalletHoldingResponseDataToJSON(value?: GetWeb3WalletHoldingResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'walletId': value.walletId,
    'holdings': ((value.holdings as Array<any>).map(GetWeb3WalletHoldingResponseDataHoldingsToJSON)),
    'chains': ((value.chains as Array<any>).map(GetWeb3WalletHoldingResponseDataChainsToJSON)),
  };
}

