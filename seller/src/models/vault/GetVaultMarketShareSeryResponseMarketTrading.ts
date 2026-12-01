export interface GetVaultMarketShareSeryResponseMarketTrading {
	mode: GetVaultMarketShareSeryResponseMarketTradingModeEnum;
	windows: Array<{ [key: string]: any; }>;
	tz?: string | null;
	open: boolean;
	opensAt?: string | null;
	closesAt?: string | null;
	text: string;
}
export enum GetVaultMarketShareSeryResponseMarketTradingModeEnum {
	Continuous = 'continuous',
	Windows = 'windows'
}
export function GetVaultMarketShareSeryResponseMarketTradingFromJSON(json: any): GetVaultMarketShareSeryResponseMarketTrading {
	return GetVaultMarketShareSeryResponseMarketTradingFromJSONTyped(json, false);
}
export function GetVaultMarketShareSeryResponseMarketTradingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareSeryResponseMarketTrading {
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
export function GetVaultMarketShareSeryResponseMarketTradingToJSON(value?: GetVaultMarketShareSeryResponseMarketTrading | null): any {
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
