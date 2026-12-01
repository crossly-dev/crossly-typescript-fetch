import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketDealerPoolsItemLadder,
  ListVaultMarketDealerPoolsItemLadderFromJSON,
  ListVaultMarketDealerPoolsItemLadderFromJSONTyped,
  ListVaultMarketDealerPoolsItemLadderToJSON,
} from './ListVaultMarketDealerPoolsItemLadder.ts';
import {
  ListVaultMarketDealerPoolsItemLegs,
  ListVaultMarketDealerPoolsItemLegsFromJSON,
  ListVaultMarketDealerPoolsItemLegsFromJSONTyped,
  ListVaultMarketDealerPoolsItemLegsToJSON,
} from './ListVaultMarketDealerPoolsItemLegs.ts';
import {
  ListVaultMarketDealerPoolsItemOpsPause,
  ListVaultMarketDealerPoolsItemOpsPauseFromJSON,
  ListVaultMarketDealerPoolsItemOpsPauseFromJSONTyped,
  ListVaultMarketDealerPoolsItemOpsPauseToJSON,
} from './ListVaultMarketDealerPoolsItemOpsPause.ts';
import {
  ListVaultMarketDealerPoolsItemRecycle,
  ListVaultMarketDealerPoolsItemRecycleFromJSON,
  ListVaultMarketDealerPoolsItemRecycleFromJSONTyped,
  ListVaultMarketDealerPoolsItemRecycleToJSON,
} from './ListVaultMarketDealerPoolsItemRecycle.ts';

export interface ListVaultMarketDealerPoolsItem {
  id: string;
  bookKey: string;
  kind: string;
  delta: number;
  feeBps: number;
  spotCents: number;
  startSpotCents: number;
  depth: number;
  units: number;
  cashCents: number;
  minPriceCents?: number | null;
  maxPriceCents?: number | null;
  unitsBought: number;
  unitsSold: number;
  boughtCents: number;
  soldCents: number;
  valueCents: number;
  status: string;
  state: string;
  stateReason?: string | null;
  recycleProceeds: boolean;
  recycle: ListVaultMarketDealerPoolsItemRecycle;
  opsPause?: ListVaultMarketDealerPoolsItemOpsPause | null;
  ladder: ListVaultMarketDealerPoolsItemLadder;
  legs: Array<ListVaultMarketDealerPoolsItemLegs>;
  checkedAt?: string | null;
  createdAt: string;
  closedAt?: string | null;
}

export function ListVaultMarketDealerPoolsItemFromJSON(json: any): ListVaultMarketDealerPoolsItem {
  return ListVaultMarketDealerPoolsItemFromJSONTyped(json, false);
}

export function ListVaultMarketDealerPoolsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketDealerPoolsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'bookKey': json['bookKey'],
    'kind': json['kind'],
    'delta': json['delta'],
    'feeBps': json['feeBps'],
    'spotCents': json['spotCents'],
    'startSpotCents': json['startSpotCents'],
    'depth': json['depth'],
    'units': json['units'],
    'cashCents': json['cashCents'],
    'minPriceCents': !exists(json, 'minPriceCents') ? undefined : json['minPriceCents'],
    'maxPriceCents': !exists(json, 'maxPriceCents') ? undefined : json['maxPriceCents'],
    'unitsBought': json['unitsBought'],
    'unitsSold': json['unitsSold'],
    'boughtCents': json['boughtCents'],
    'soldCents': json['soldCents'],
    'valueCents': json['valueCents'],
    'status': json['status'],
    'state': json['state'],
    'stateReason': !exists(json, 'stateReason') ? undefined : json['stateReason'],
    'recycleProceeds': json['recycleProceeds'],
    'recycle': ListVaultMarketDealerPoolsItemRecycleFromJSON(json['recycle']),
    'opsPause': !exists(json, 'opsPause') ? undefined : ListVaultMarketDealerPoolsItemOpsPauseFromJSON(json['opsPause']),
    'ladder': ListVaultMarketDealerPoolsItemLadderFromJSON(json['ladder']),
    'legs': ((json['legs'] as Array<any>).map(ListVaultMarketDealerPoolsItemLegsFromJSON)),
    'checkedAt': !exists(json, 'checkedAt') ? undefined : json['checkedAt'],
    'createdAt': json['createdAt'],
    'closedAt': !exists(json, 'closedAt') ? undefined : json['closedAt'],
  };
}

export function ListVaultMarketDealerPoolsItemToJSON(value?: ListVaultMarketDealerPoolsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'bookKey': value.bookKey,
    'kind': value.kind,
    'delta': value.delta,
    'feeBps': value.feeBps,
    'spotCents': value.spotCents,
    'startSpotCents': value.startSpotCents,
    'depth': value.depth,
    'units': value.units,
    'cashCents': value.cashCents,
    'minPriceCents': value.minPriceCents,
    'maxPriceCents': value.maxPriceCents,
    'unitsBought': value.unitsBought,
    'unitsSold': value.unitsSold,
    'boughtCents': value.boughtCents,
    'soldCents': value.soldCents,
    'valueCents': value.valueCents,
    'status': value.status,
    'state': value.state,
    'stateReason': value.stateReason,
    'recycleProceeds': value.recycleProceeds,
    'recycle': ListVaultMarketDealerPoolsItemRecycleToJSON(value.recycle),
    'opsPause': ListVaultMarketDealerPoolsItemOpsPauseToJSON(value.opsPause),
    'ladder': ListVaultMarketDealerPoolsItemLadderToJSON(value.ladder),
    'legs': ((value.legs as Array<any>).map(ListVaultMarketDealerPoolsItemLegsToJSON)),
    'checkedAt': value.checkedAt,
    'createdAt': value.createdAt,
    'closedAt': value.closedAt,
  };
}

