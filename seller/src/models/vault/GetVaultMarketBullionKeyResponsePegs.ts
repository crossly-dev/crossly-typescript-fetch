export interface GetVaultMarketBullionKeyResponsePegs {
	liveBids: number;
	liveAsks: number;
	pulled: number;
}
export function GetVaultMarketBullionKeyResponsePegsFromJSON(json: any): GetVaultMarketBullionKeyResponsePegs {
	return GetVaultMarketBullionKeyResponsePegsFromJSONTyped(json, false);
}
export function GetVaultMarketBullionKeyResponsePegsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketBullionKeyResponsePegs {
	if (json == null) return json;
	return {
		'liveBids': json['liveBids'],
		'liveAsks': json['liveAsks'],
		'pulled': json['pulled'],
	};
}
export function GetVaultMarketBullionKeyResponsePegsToJSON(value?: GetVaultMarketBullionKeyResponsePegs | null): any {
	if (value == null) return value;
	return {
		'liveBids': value.liveBids,
		'liveAsks': value.liveAsks,
		'pulled': value.pulled,
	};
}
