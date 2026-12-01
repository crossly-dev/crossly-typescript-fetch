export interface GetVaultMarketWidgetSummaryResponseWatch {
	bookKey: string;
	name?: string | null;
	label?: string | null;
	markCents?: number | null;
	markQuality: GetVaultMarketWidgetSummaryResponseWatchMarkQualityEnum;
	change24hBps?: number | null;
	change7dBps?: number | null;
	/** The last daily marks, oldest first, in cents. */
	sparkline: Array<number>;
	/** True when it is the key you picked for the widget; false when your pick is no longer watched and the newest watch stands in. */
	chosen: boolean;
	appPath: string;
	webUrl: string;
}
export enum GetVaultMarketWidgetSummaryResponseWatchMarkQualityEnum {
	None = 'none',
	C = 'C',
	A = 'A',
	B = 'B'
}
export function GetVaultMarketWidgetSummaryResponseWatchFromJSON(json: any): GetVaultMarketWidgetSummaryResponseWatch {
	return GetVaultMarketWidgetSummaryResponseWatchFromJSONTyped(json, false);
}
export function GetVaultMarketWidgetSummaryResponseWatchFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketWidgetSummaryResponseWatch {
	if (json == null) return json;
	return {
		'bookKey': json['bookKey'],
		'name': json['name'] ?? undefined,
		'label': json['label'] ?? undefined,
		'markCents': json['markCents'] ?? undefined,
		'markQuality': json['markQuality'],
		'change24hBps': json['change24hBps'] ?? undefined,
		'change7dBps': json['change7dBps'] ?? undefined,
		'sparkline': json['sparkline'],
		'chosen': json['chosen'],
		'appPath': json['appPath'],
		'webUrl': json['webUrl'],
	};
}
export function GetVaultMarketWidgetSummaryResponseWatchToJSON(value?: GetVaultMarketWidgetSummaryResponseWatch | null): any {
	if (value == null) return value;
	return {
		'bookKey': value.bookKey,
		'name': value.name,
		'label': value.label,
		'markCents': value.markCents,
		'markQuality': value.markQuality,
		'change24hBps': value.change24hBps,
		'change7dBps': value.change7dBps,
		'sparkline': value.sparkline,
		'chosen': value.chosen,
		'appPath': value.appPath,
		'webUrl': value.webUrl,
	};
}
