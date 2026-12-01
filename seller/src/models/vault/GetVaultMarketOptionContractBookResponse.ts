import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketOptionContractBookResponseBids,
  GetVaultMarketOptionContractBookResponseBidsFromJSON,
  GetVaultMarketOptionContractBookResponseBidsFromJSONTyped,
  GetVaultMarketOptionContractBookResponseBidsToJSON,
} from './GetVaultMarketOptionContractBookResponseBids.ts';
import {
  GetVaultMarketOptionContractBookResponseTrades,
  GetVaultMarketOptionContractBookResponseTradesFromJSON,
  GetVaultMarketOptionContractBookResponseTradesFromJSONTyped,
  GetVaultMarketOptionContractBookResponseTradesToJSON,
} from './GetVaultMarketOptionContractBookResponseTrades.ts';

export interface GetVaultMarketOptionContractBookResponse {
  contractId: string;
  symbol: string;
  status: GetVaultMarketOptionContractBookResponseStatusEnum;
  underlying: string;
  bids: Array<GetVaultMarketOptionContractBookResponseBids>;
  asks: Array<GetVaultMarketOptionContractBookResponseBids>;
  bestBidCents: number;
  bestAskCents: number;
  trades: Array<GetVaultMarketOptionContractBookResponseTrades>;
}

export enum GetVaultMarketOptionContractBookResponseStatusEnum {
  Expired = 'expired',
  Open = 'open',
  Delisted = 'delisted',
  Settled = 'settled',
  Frozen = 'frozen'
}

export function GetVaultMarketOptionContractBookResponseFromJSON(json: any): GetVaultMarketOptionContractBookResponse {
  return GetVaultMarketOptionContractBookResponseFromJSONTyped(json, false);
}

export function GetVaultMarketOptionContractBookResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionContractBookResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'contractId': json['contractId'],
    'symbol': json['symbol'],
    'status': json['status'],
    'underlying': json['underlying'],
    'bids': ((json['bids'] as Array<any>).map(GetVaultMarketOptionContractBookResponseBidsFromJSON)),
    'asks': ((json['asks'] as Array<any>).map(GetVaultMarketOptionContractBookResponseBidsFromJSON)),
    'bestBidCents': json['bestBidCents'],
    'bestAskCents': json['bestAskCents'],
    'trades': ((json['trades'] as Array<any>).map(GetVaultMarketOptionContractBookResponseTradesFromJSON)),
  };
}

export function GetVaultMarketOptionContractBookResponseToJSON(value?: GetVaultMarketOptionContractBookResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'contractId': value.contractId,
    'symbol': value.symbol,
    'status': value.status,
    'underlying': value.underlying,
    'bids': ((value.bids as Array<any>).map(GetVaultMarketOptionContractBookResponseBidsToJSON)),
    'asks': ((value.asks as Array<any>).map(GetVaultMarketOptionContractBookResponseBidsToJSON)),
    'bestBidCents': value.bestBidCents,
    'bestAskCents': value.bestAskCents,
    'trades': ((value.trades as Array<any>).map(GetVaultMarketOptionContractBookResponseTradesToJSON)),
  };
}

