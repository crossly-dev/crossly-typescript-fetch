export interface ListCosmSupplyScheduleItem {
	cumulativeMintedAtLeast: string;
	rateMultiplierBps: number;
	label: string;
}
export function ListCosmSupplyScheduleItemFromJSON(json: any): ListCosmSupplyScheduleItem {
	return ListCosmSupplyScheduleItemFromJSONTyped(json, false);
}
export function ListCosmSupplyScheduleItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCosmSupplyScheduleItem {
	if (json == null) return json;
	return {
		'cumulativeMintedAtLeast': json['cumulativeMintedAtLeast'],
		'rateMultiplierBps': json['rateMultiplierBps'],
		'label': json['label'],
	};
}
export function ListCosmSupplyScheduleItemToJSON(value?: ListCosmSupplyScheduleItem | null): any {
	if (value == null) return value;
	return {
		'cumulativeMintedAtLeast': value.cumulativeMintedAtLeast,
		'rateMultiplierBps': value.rateMultiplierBps,
		'label': value.label,
	};
}
