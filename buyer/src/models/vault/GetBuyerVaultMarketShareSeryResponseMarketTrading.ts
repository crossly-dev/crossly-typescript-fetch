export interface GetBuyerVaultMarketShareSeryResponseMarketTrading {
	mode: GetBuyerVaultMarketShareSeryResponseMarketTradingModeEnum;
	windows: Array<{ [key: string]: any; }>;
	tz?: string | null;
	open: boolean;
	opensAt?: string | null;
	closesAt?: string | null;
	text: string;
}
export enum GetBuyerVaultMarketShareSeryResponseMarketTradingModeEnum {
	Continuous = 'continuous',
	Windows = 'windows'
}
export function GetBuyerVaultMarketShareSeryResponseMarketTradingFromJSON(json: any): GetBuyerVaultMarketShareSeryResponseMarketTrading {
	return GetBuyerVaultMarketShareSeryResponseMarketTradingFromJSONTyped(json, false);
}
export function GetBuyerVaultMarketShareSeryResponseMarketTradingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketShareSeryResponseMarketTrading {
	if (json == null) return json;
	return {
		'mode': json['mode'],
		'windows': json['windows'],
		'tz': json['tz'] ?? undefined,
		'open': json['open'],
		'opensAt': json['opensAt'] ?? undefined,
		'closesAt': json['closesAt'] ?? undefined,
		'text': json['text'],
	};
}
export function GetBuyerVaultMarketShareSeryResponseMarketTradingToJSON(value?: GetBuyerVaultMarketShareSeryResponseMarketTrading | null): any {
	if (value == null) return value;
	return {
		'mode': value.mode,
		'windows': value.windows,
		'tz': value.tz,
		'open': value.open,
		'opensAt': value.opensAt,
		'closesAt': value.closesAt,
		'text': value.text,
	};
}
