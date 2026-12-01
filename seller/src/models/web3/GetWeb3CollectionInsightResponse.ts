import { exists } from '../../runtime.ts';
import { GetWeb3CollectionInsightResponseDaily, GetWeb3CollectionInsightResponseDailyFromJSON, GetWeb3CollectionInsightResponseDailyToJSON } from './GetWeb3CollectionInsightResponseDaily.ts';
import { GetWeb3CollectionInsightResponseHolders, GetWeb3CollectionInsightResponseHoldersFromJSON, GetWeb3CollectionInsightResponseHoldersToJSON } from './GetWeb3CollectionInsightResponseHolders.ts';
import { GetWeb3CollectionInsightResponseStats, GetWeb3CollectionInsightResponseStatsFromJSON, GetWeb3CollectionInsightResponseStatsToJSON } from './GetWeb3CollectionInsightResponseStats.ts';
import { GetWeb3CollectionInsightResponseTransfers, GetWeb3CollectionInsightResponseTransfersFromJSON, GetWeb3CollectionInsightResponseTransfersToJSON } from './GetWeb3CollectionInsightResponseTransfers.ts';
export interface GetWeb3CollectionInsightResponse {
	owners?: number | null;
	holders?: GetWeb3CollectionInsightResponseHolders | null;
	totalSupply?: number | null;
	traitCounts?: { [key: string]: any; } | null;
	/** The activity feed: newest first, sales carry their price. */
	transfers: Array<GetWeb3CollectionInsightResponseTransfers>;
	sales: Array<GetWeb3CollectionInsightResponseTransfers>;
	stats: GetWeb3CollectionInsightResponseStats;
	daily: Array<GetWeb3CollectionInsightResponseDaily>;
	refreshedAt: string;
}
export function GetWeb3CollectionInsightResponseFromJSON(json: any): GetWeb3CollectionInsightResponse {
	return GetWeb3CollectionInsightResponseFromJSONTyped(json, false);
}
export function GetWeb3CollectionInsightResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3CollectionInsightResponse {
	if (json == null) return json;
	return {
		'owners': json['owners'] ?? undefined,
		'holders': !exists(json, 'holders') ? undefined : GetWeb3CollectionInsightResponseHoldersFromJSON(json['holders']),
		'totalSupply': json['totalSupply'] ?? undefined,
		'traitCounts': json['traitCounts'] ?? undefined,
		'transfers': ((json['transfers'] as Array<any>).map(GetWeb3CollectionInsightResponseTransfersFromJSON)),
		'sales': ((json['sales'] as Array<any>).map(GetWeb3CollectionInsightResponseTransfersFromJSON)),
		'stats': GetWeb3CollectionInsightResponseStatsFromJSON(json['stats']),
		'daily': ((json['daily'] as Array<any>).map(GetWeb3CollectionInsightResponseDailyFromJSON)),
		'refreshedAt': json['refreshedAt'],
	};
}
export function GetWeb3CollectionInsightResponseToJSON(value?: GetWeb3CollectionInsightResponse | null): any {
	if (value == null) return value;
	return {
		'owners': value.owners,
		'holders': GetWeb3CollectionInsightResponseHoldersToJSON(value.holders),
		'totalSupply': value.totalSupply,
		'traitCounts': value.traitCounts,
		'transfers': ((value.transfers as Array<any>).map(GetWeb3CollectionInsightResponseTransfersToJSON)),
		'sales': ((value.sales as Array<any>).map(GetWeb3CollectionInsightResponseTransfersToJSON)),
		'stats': GetWeb3CollectionInsightResponseStatsToJSON(value.stats),
		'daily': ((value.daily as Array<any>).map(GetWeb3CollectionInsightResponseDailyToJSON)),
		'refreshedAt': value.refreshedAt,
	};
}
