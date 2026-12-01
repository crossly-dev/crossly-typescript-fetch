import { exists } from '../../runtime.ts';
import { GetVaultMarketMarketModelResponseHalt, GetVaultMarketMarketModelResponseHaltFromJSON, GetVaultMarketMarketModelResponseHaltToJSON } from './GetVaultMarketMarketModelResponseHalt.ts';
import { GetVaultMarketProDepthResponse, GetVaultMarketProDepthResponseFromJSON, GetVaultMarketProDepthResponseToJSON } from './GetVaultMarketProDepthResponse.ts';
import { GetVaultMarketProStatResponse, GetVaultMarketProStatResponseFromJSON, GetVaultMarketProStatResponseToJSON } from './GetVaultMarketProStatResponse.ts';
import { ListVaultMarketProTapeItem, ListVaultMarketProTapeItemFromJSON, ListVaultMarketProTapeItemToJSON } from './ListVaultMarketProTapeItem.ts';
export interface GetVaultMarketProSnapshotResponse {
	bookKey: string;
	depth: GetVaultMarketProDepthResponse;
	trades: Array<ListVaultMarketProTapeItem>;
	stats: GetVaultMarketProStatResponse;
	markCents?: number | null;
	halt?: GetVaultMarketMarketModelResponseHalt | null;
}
export function GetVaultMarketProSnapshotResponseFromJSON(json: any): GetVaultMarketProSnapshotResponse {
	return GetVaultMarketProSnapshotResponseFromJSONTyped(json, false);
}
export function GetVaultMarketProSnapshotResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketProSnapshotResponse {
	if (json == null) return json;
	return {
		'bookKey': json['bookKey'],
		'depth': GetVaultMarketProDepthResponseFromJSON(json['depth']),
		'trades': ((json['trades'] as Array<any>).map(ListVaultMarketProTapeItemFromJSON)),
		'stats': GetVaultMarketProStatResponseFromJSON(json['stats']),
		'markCents': json['markCents'] ?? undefined,
		'halt': !exists(json, 'halt') ? undefined : GetVaultMarketMarketModelResponseHaltFromJSON(json['halt']),
	};
}
export function GetVaultMarketProSnapshotResponseToJSON(value?: GetVaultMarketProSnapshotResponse | null): any {
	if (value == null) return value;
	return {
		'bookKey': value.bookKey,
		'depth': GetVaultMarketProDepthResponseToJSON(value.depth),
		'trades': ((value.trades as Array<any>).map(ListVaultMarketProTapeItemToJSON)),
		'stats': GetVaultMarketProStatResponseToJSON(value.stats),
		'markCents': value.markCents,
		'halt': GetVaultMarketMarketModelResponseHaltToJSON(value.halt),
	};
}
