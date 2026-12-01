import { ListVaultMarketAuctionsItemLots, ListVaultMarketAuctionsItemLotsFromJSON, ListVaultMarketAuctionsItemLotsToJSON } from './ListVaultMarketAuctionsItemLots.ts';
export interface ListVaultMarketAuctionsItem {
	id: string;
	kind: ListVaultMarketAuctionsItemKindEnum;
	title: string;
	startsAt: string;
	endsAt: string;
	status: string;
	biddingOpen: boolean;
	lots: Array<ListVaultMarketAuctionsItemLots>;
}
export enum ListVaultMarketAuctionsItemKindEnum {
	Weekly = 'weekly',
	Premier = 'premier'
}
export function ListVaultMarketAuctionsItemFromJSON(json: any): ListVaultMarketAuctionsItem {
	return ListVaultMarketAuctionsItemFromJSONTyped(json, false);
}
export function ListVaultMarketAuctionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketAuctionsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'kind': json['kind'],
		'title': json['title'],
		'startsAt': json['startsAt'],
		'endsAt': json['endsAt'],
		'status': json['status'],
		'biddingOpen': json['biddingOpen'],
		'lots': ((json['lots'] as Array<any>).map(ListVaultMarketAuctionsItemLotsFromJSON)),
	};
}
export function ListVaultMarketAuctionsItemToJSON(value?: ListVaultMarketAuctionsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'kind': value.kind,
		'title': value.title,
		'startsAt': value.startsAt,
		'endsAt': value.endsAt,
		'status': value.status,
		'biddingOpen': value.biddingOpen,
		'lots': ((value.lots as Array<any>).map(ListVaultMarketAuctionsItemLotsToJSON)),
	};
}
