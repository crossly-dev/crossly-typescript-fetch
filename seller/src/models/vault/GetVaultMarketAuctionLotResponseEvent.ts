export interface GetVaultMarketAuctionLotResponseEvent {
	id: string;
	kind: GetVaultMarketAuctionLotResponseEventKindEnum;
	title: string;
	startsAt: string;
	endsAt: string;
}
export enum GetVaultMarketAuctionLotResponseEventKindEnum {
	Weekly = 'weekly',
	Premier = 'premier'
}
export function GetVaultMarketAuctionLotResponseEventFromJSON(json: any): GetVaultMarketAuctionLotResponseEvent {
	return GetVaultMarketAuctionLotResponseEventFromJSONTyped(json, false);
}
export function GetVaultMarketAuctionLotResponseEventFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketAuctionLotResponseEvent {
	if (json == null) return json;
	return {
		'id': json['id'],
		'kind': json['kind'],
		'title': json['title'],
		'startsAt': json['startsAt'],
		'endsAt': json['endsAt'],
	};
}
export function GetVaultMarketAuctionLotResponseEventToJSON(value?: GetVaultMarketAuctionLotResponseEvent | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'kind': value.kind,
		'title': value.title,
		'startsAt': value.startsAt,
		'endsAt': value.endsAt,
	};
}
