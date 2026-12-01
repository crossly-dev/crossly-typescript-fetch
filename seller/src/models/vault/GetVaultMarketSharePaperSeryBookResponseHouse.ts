export interface GetVaultMarketSharePaperSeryBookResponseHouse {
	bidCents: number;
	askCents: number;
}
export function GetVaultMarketSharePaperSeryBookResponseHouseFromJSON(json: any): GetVaultMarketSharePaperSeryBookResponseHouse {
	return GetVaultMarketSharePaperSeryBookResponseHouseFromJSONTyped(json, false);
}
export function GetVaultMarketSharePaperSeryBookResponseHouseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketSharePaperSeryBookResponseHouse {
	if (json == null) return json;
	return {
		'bidCents': json['bidCents'],
		'askCents': json['askCents'],
	};
}
export function GetVaultMarketSharePaperSeryBookResponseHouseToJSON(value?: GetVaultMarketSharePaperSeryBookResponseHouse | null): any {
	if (value == null) return value;
	return {
		'bidCents': value.bidCents,
		'askCents': value.askCents,
	};
}
