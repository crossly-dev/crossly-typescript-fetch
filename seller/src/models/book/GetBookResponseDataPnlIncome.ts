export interface GetBookResponseDataPnlIncome {
	key: string;
	label: string;
	scheduleCLine?: string | null;
	cents: number;
	drill?: { [key: string]: any; } | null;
}
export function GetBookResponseDataPnlIncomeFromJSON(json: any): GetBookResponseDataPnlIncome {
	return GetBookResponseDataPnlIncomeFromJSONTyped(json, false);
}
export function GetBookResponseDataPnlIncomeFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookResponseDataPnlIncome {
	if (json == null) return json;
	return {
		'key': json['key'],
		'label': json['label'],
		'scheduleCLine': json['scheduleCLine'] ?? undefined,
		'cents': json['cents'],
		'drill': json['drill'] ?? undefined,
	};
}
export function GetBookResponseDataPnlIncomeToJSON(value?: GetBookResponseDataPnlIncome | null): any {
	if (value == null) return value;
	return {
		'key': value.key,
		'label': value.label,
		'scheduleCLine': value.scheduleCLine,
		'cents': value.cents,
		'drill': value.drill,
	};
}
