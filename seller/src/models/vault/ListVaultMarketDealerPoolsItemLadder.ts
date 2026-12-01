import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketDealerPoolsItemLadderBids,
  ListVaultMarketDealerPoolsItemLadderBidsFromJSON,
  ListVaultMarketDealerPoolsItemLadderBidsFromJSONTyped,
  ListVaultMarketDealerPoolsItemLadderBidsToJSON,
} from './ListVaultMarketDealerPoolsItemLadderBids.ts';

export interface ListVaultMarketDealerPoolsItemLadder {
  bids: Array<ListVaultMarketDealerPoolsItemLadderBids>;
  asks: Array<ListVaultMarketDealerPoolsItemLadderBids>;
  bidLimit?: ListVaultMarketDealerPoolsItemLadderBidLimitEnum;
  askLimit?: ListVaultMarketDealerPoolsItemLadderAskLimitEnum;
}

export enum ListVaultMarketDealerPoolsItemLadderBidLimitEnum {
  Floor = 'floor',
  Ceiling = 'ceiling',
  NoUnits = 'no_units',
  NoCash = 'no_cash',
  CurveEnd = 'curve_end'
}/**
*/
export enum ListVaultMarketDealerPoolsItemLadderAskLimitEnum {
  Floor = 'floor',
  Ceiling = 'ceiling',
  NoUnits = 'no_units',
  NoCash = 'no_cash',
  CurveEnd = 'curve_end'
}

export function ListVaultMarketDealerPoolsItemLadderFromJSON(json: any): ListVaultMarketDealerPoolsItemLadder {
  return ListVaultMarketDealerPoolsItemLadderFromJSONTyped(json, false);
}

export function ListVaultMarketDealerPoolsItemLadderFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketDealerPoolsItemLadder {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bids': ((json['bids'] as Array<any>).map(ListVaultMarketDealerPoolsItemLadderBidsFromJSON)),
    'asks': ((json['asks'] as Array<any>).map(ListVaultMarketDealerPoolsItemLadderBidsFromJSON)),
    'bidLimit': !exists(json, 'bidLimit') ? undefined : json['bidLimit'],
    'askLimit': !exists(json, 'askLimit') ? undefined : json['askLimit'],
  };
}

export function ListVaultMarketDealerPoolsItemLadderToJSON(value?: ListVaultMarketDealerPoolsItemLadder | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bids': ((value.bids as Array<any>).map(ListVaultMarketDealerPoolsItemLadderBidsToJSON)),
    'asks': ((value.asks as Array<any>).map(ListVaultMarketDealerPoolsItemLadderBidsToJSON)),
    'bidLimit': value.bidLimit,
    'askLimit': value.askLimit,
  };
}

