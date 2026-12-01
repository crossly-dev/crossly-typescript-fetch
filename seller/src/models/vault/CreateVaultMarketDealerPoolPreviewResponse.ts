import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketDealerPoolsItemLadderBids,
  ListVaultMarketDealerPoolsItemLadderBidsFromJSON,
  ListVaultMarketDealerPoolsItemLadderBidsFromJSONTyped,
  ListVaultMarketDealerPoolsItemLadderBidsToJSON,
} from './ListVaultMarketDealerPoolsItemLadderBids.ts';

export interface CreateVaultMarketDealerPoolPreviewResponse {
  buyerFeeBps: number;
  valueCents: number;
  bids: Array<ListVaultMarketDealerPoolsItemLadderBids>;
  asks: Array<ListVaultMarketDealerPoolsItemLadderBids>;
  /**
   * Why a side has fewer levels than the depth (null = full).
   */
  bidLimit?: CreateVaultMarketDealerPoolPreviewResponseBidLimitEnum;
  askLimit?: CreateVaultMarketDealerPoolPreviewResponseAskLimitEnum;
}

export enum CreateVaultMarketDealerPoolPreviewResponseBidLimitEnum {
  Floor = 'floor',
  Ceiling = 'ceiling',
  NoUnits = 'no_units',
  NoCash = 'no_cash',
  CurveEnd = 'curve_end'
}/**
*/
export enum CreateVaultMarketDealerPoolPreviewResponseAskLimitEnum {
  Floor = 'floor',
  Ceiling = 'ceiling',
  NoUnits = 'no_units',
  NoCash = 'no_cash',
  CurveEnd = 'curve_end'
}

export function CreateVaultMarketDealerPoolPreviewResponseFromJSON(json: any): CreateVaultMarketDealerPoolPreviewResponse {
  return CreateVaultMarketDealerPoolPreviewResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketDealerPoolPreviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketDealerPoolPreviewResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'buyerFeeBps': json['buyerFeeBps'],
    'valueCents': json['valueCents'],
    'bids': ((json['bids'] as Array<any>).map(ListVaultMarketDealerPoolsItemLadderBidsFromJSON)),
    'asks': ((json['asks'] as Array<any>).map(ListVaultMarketDealerPoolsItemLadderBidsFromJSON)),
    'bidLimit': !exists(json, 'bidLimit') ? undefined : json['bidLimit'],
    'askLimit': !exists(json, 'askLimit') ? undefined : json['askLimit'],
  };
}

export function CreateVaultMarketDealerPoolPreviewResponseToJSON(value?: CreateVaultMarketDealerPoolPreviewResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'buyerFeeBps': value.buyerFeeBps,
    'valueCents': value.valueCents,
    'bids': ((value.bids as Array<any>).map(ListVaultMarketDealerPoolsItemLadderBidsToJSON)),
    'asks': ((value.asks as Array<any>).map(ListVaultMarketDealerPoolsItemLadderBidsToJSON)),
    'bidLimit': value.bidLimit,
    'askLimit': value.askLimit,
  };
}

