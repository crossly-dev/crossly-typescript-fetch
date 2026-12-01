import { exists } from '../../runtime.ts';
import { ListVaultMarketDealerPoolsItemLadder, ListVaultMarketDealerPoolsItemLadderFromJSON, ListVaultMarketDealerPoolsItemLadderToJSON } from './ListVaultMarketDealerPoolsItemLadder.ts';
import { ListVaultMarketDealerPoolsItemLegs, ListVaultMarketDealerPoolsItemLegsFromJSON, ListVaultMarketDealerPoolsItemLegsToJSON } from './ListVaultMarketDealerPoolsItemLegs.ts';
import { ListVaultMarketDealerPoolsItemOpsPause, ListVaultMarketDealerPoolsItemOpsPauseFromJSON, ListVaultMarketDealerPoolsItemOpsPauseToJSON } from './ListVaultMarketDealerPoolsItemOpsPause.ts';
import { ListVaultMarketDealerPoolsItemRecycle, ListVaultMarketDealerPoolsItemRecycleFromJSON, ListVaultMarketDealerPoolsItemRecycleToJSON } from './ListVaultMarketDealerPoolsItemRecycle.ts';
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
	if (json == null) return json;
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
		'minPriceCents': json['minPriceCents'] ?? undefined,
		'maxPriceCents': json['maxPriceCents'] ?? undefined,
		'unitsBought': json['unitsBought'],
		'unitsSold': json['unitsSold'],
		'boughtCents': json['boughtCents'],
		'soldCents': json['soldCents'],
		'valueCents': json['valueCents'],
		'status': json['status'],
		'state': json['state'],
		'stateReason': json['stateReason'] ?? undefined,
		'recycleProceeds': json['recycleProceeds'],
		'recycle': ListVaultMarketDealerPoolsItemRecycleFromJSON(json['recycle']),
		'opsPause': !exists(json, 'opsPause') ? undefined : ListVaultMarketDealerPoolsItemOpsPauseFromJSON(json['opsPause']),
		'ladder': ListVaultMarketDealerPoolsItemLadderFromJSON(json['ladder']),
		'legs': ((json['legs'] as Array<any>).map(ListVaultMarketDealerPoolsItemLegsFromJSON)),
		'checkedAt': json['checkedAt'] ?? undefined,
		'createdAt': json['createdAt'],
		'closedAt': json['closedAt'] ?? undefined,
	};
}
export function ListVaultMarketDealerPoolsItemToJSON(value?: ListVaultMarketDealerPoolsItem | null): any {
	if (value == null) return value;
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
