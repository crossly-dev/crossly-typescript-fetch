import { exists } from '../../runtime.ts';
import { GetVaultMarketUnitStoryResponseChainBroken, GetVaultMarketUnitStoryResponseChainBrokenFromJSON, GetVaultMarketUnitStoryResponseChainBrokenToJSON } from './GetVaultMarketUnitStoryResponseChainBroken.ts';
export interface GetVaultMarketUnitStoryResponseChain {
	receipts: number;
	events: number;
	/** Every receipt's chain re-walked on this read and intact. */
	ok: boolean;
	broken?: GetVaultMarketUnitStoryResponseChainBroken | null;
	/** The live receipt's number and head hash, if it has one. */
	receiptNo?: string | null;
	head?: string | null;
}
export function GetVaultMarketUnitStoryResponseChainFromJSON(json: any): GetVaultMarketUnitStoryResponseChain {
	return GetVaultMarketUnitStoryResponseChainFromJSONTyped(json, false);
}
export function GetVaultMarketUnitStoryResponseChainFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketUnitStoryResponseChain {
	if (json == null) return json;
	return {
		'receipts': json['receipts'],
		'events': json['events'],
		'ok': json['ok'],
		'broken': !exists(json, 'broken') ? undefined : GetVaultMarketUnitStoryResponseChainBrokenFromJSON(json['broken']),
		'receiptNo': json['receiptNo'] ?? undefined,
		'head': json['head'] ?? undefined,
	};
}
export function GetVaultMarketUnitStoryResponseChainToJSON(value?: GetVaultMarketUnitStoryResponseChain | null): any {
	if (value == null) return value;
	return {
		'receipts': value.receipts,
		'events': value.events,
		'ok': value.ok,
		'broken': GetVaultMarketUnitStoryResponseChainBrokenToJSON(value.broken),
		'receiptNo': value.receiptNo,
		'head': value.head,
	};
}
