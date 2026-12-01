import { GetVaultMarketMarketResponseAuctions, GetVaultMarketMarketResponseAuctionsFromJSON, GetVaultMarketMarketResponseAuctionsToJSON } from './GetVaultMarketMarketResponseAuctions.ts';
import { GetVaultMarketMarketResponseHistory, GetVaultMarketMarketResponseHistoryFromJSON, GetVaultMarketMarketResponseHistoryToJSON } from './GetVaultMarketMarketResponseHistory.ts';
import { GetVaultMarketMarketResponseLending, GetVaultMarketMarketResponseLendingFromJSON, GetVaultMarketMarketResponseLendingToJSON } from './GetVaultMarketMarketResponseLending.ts';
import { GetVaultMarketMarketResponseMark, GetVaultMarketMarketResponseMarkFromJSON, GetVaultMarketMarketResponseMarkToJSON } from './GetVaultMarketMarketResponseMark.ts';
import { GetVaultMarketMarketResponseMarkRead, GetVaultMarketMarketResponseMarkReadFromJSON, GetVaultMarketMarketResponseMarkReadToJSON } from './GetVaultMarketMarketResponseMarkRead.ts';
import { GetVaultMarketMarketResponseOpenInterest, GetVaultMarketMarketResponseOpenInterestFromJSON, GetVaultMarketMarketResponseOpenInterestToJSON } from './GetVaultMarketMarketResponseOpenInterest.ts';
import { GetVaultMarketMarketResponseTier, GetVaultMarketMarketResponseTierFromJSON, GetVaultMarketMarketResponseTierToJSON } from './GetVaultMarketMarketResponseTier.ts';
import { ListVaultMarketOpeningItemKey, ListVaultMarketOpeningItemKeyFromJSON, ListVaultMarketOpeningItemKeyToJSON } from './ListVaultMarketOpeningItemKey.ts';
export interface GetVaultMarketMarketResponse {
	mark: GetVaultMarketMarketResponseMark;
	markRead: GetVaultMarketMarketResponseMarkRead;
	history: Array<GetVaultMarketMarketResponseHistory>;
	lending: GetVaultMarketMarketResponseLending;
	tier: GetVaultMarketMarketResponseTier;
	openInterest: GetVaultMarketMarketResponseOpenInterest;
	auctions: Array<GetVaultMarketMarketResponseAuctions>;
	label: string;
	skuId: string;
	skuName?: string | null;
	imageUrl?: string | null;
	key: ListVaultMarketOpeningItemKey;
	bookKey: string;
}
export function GetVaultMarketMarketResponseFromJSON(json: any): GetVaultMarketMarketResponse {
	return GetVaultMarketMarketResponseFromJSONTyped(json, false);
}
export function GetVaultMarketMarketResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketMarketResponse {
	if (json == null) return json;
	return {
		'mark': GetVaultMarketMarketResponseMarkFromJSON(json['mark']),
		'markRead': GetVaultMarketMarketResponseMarkReadFromJSON(json['markRead']),
		'history': ((json['history'] as Array<any>).map(GetVaultMarketMarketResponseHistoryFromJSON)),
		'lending': GetVaultMarketMarketResponseLendingFromJSON(json['lending']),
		'tier': GetVaultMarketMarketResponseTierFromJSON(json['tier']),
		'openInterest': GetVaultMarketMarketResponseOpenInterestFromJSON(json['openInterest']),
		'auctions': ((json['auctions'] as Array<any>).map(GetVaultMarketMarketResponseAuctionsFromJSON)),
		'label': json['label'],
		'skuId': json['skuId'],
		'skuName': json['skuName'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'key': ListVaultMarketOpeningItemKeyFromJSON(json['key']),
		'bookKey': json['bookKey'],
	};
}
export function GetVaultMarketMarketResponseToJSON(value?: GetVaultMarketMarketResponse | null): any {
	if (value == null) return value;
	return {
		'mark': GetVaultMarketMarketResponseMarkToJSON(value.mark),
		'markRead': GetVaultMarketMarketResponseMarkReadToJSON(value.markRead),
		'history': ((value.history as Array<any>).map(GetVaultMarketMarketResponseHistoryToJSON)),
		'lending': GetVaultMarketMarketResponseLendingToJSON(value.lending),
		'tier': GetVaultMarketMarketResponseTierToJSON(value.tier),
		'openInterest': GetVaultMarketMarketResponseOpenInterestToJSON(value.openInterest),
		'auctions': ((value.auctions as Array<any>).map(GetVaultMarketMarketResponseAuctionsToJSON)),
		'label': value.label,
		'skuId': value.skuId,
		'skuName': value.skuName,
		'imageUrl': value.imageUrl,
		'key': ListVaultMarketOpeningItemKeyToJSON(value.key),
		'bookKey': value.bookKey,
	};
}
