export interface GetVaultMarketAuctionLotResponseMe {
	isOwner: boolean;
	leading: boolean;
	maxCents?: number | null;
	won: boolean;
}
export function GetVaultMarketAuctionLotResponseMeFromJSON(json: any): GetVaultMarketAuctionLotResponseMe {
	return GetVaultMarketAuctionLotResponseMeFromJSONTyped(json, false);
}
export function GetVaultMarketAuctionLotResponseMeFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketAuctionLotResponseMe {
	if (json == null) return json;
	return {
		'isOwner': json['isOwner'],
		'leading': json['leading'],
		'maxCents': json['maxCents'] ?? undefined,
		'won': json['won'],
	};
}
export function GetVaultMarketAuctionLotResponseMeToJSON(value?: GetVaultMarketAuctionLotResponseMe | null): any {
	if (value == null) return value;
	return {
		'isOwner': value.isOwner,
		'leading': value.leading,
		'maxCents': value.maxCents,
		'won': value.won,
	};
}
