export interface GetOrderPlatformLabelOptionResponseOneOfTiers {
	oz: number;
	label: string;
	chargeUsd: number;
}
export function GetOrderPlatformLabelOptionResponseOneOfTiersFromJSON(json: any): GetOrderPlatformLabelOptionResponseOneOfTiers {
	return GetOrderPlatformLabelOptionResponseOneOfTiersFromJSONTyped(json, false);
}
export function GetOrderPlatformLabelOptionResponseOneOfTiersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderPlatformLabelOptionResponseOneOfTiers {
	if (json == null) return json;
	return {
		'oz': json['oz'],
		'label': json['label'],
		'chargeUsd': json['chargeUsd'],
	};
}
export function GetOrderPlatformLabelOptionResponseOneOfTiersToJSON(value?: GetOrderPlatformLabelOptionResponseOneOfTiers | null): any {
	if (value == null) return value;
	return {
		'oz': value.oz,
		'label': value.label,
		'chargeUsd': value.chargeUsd,
	};
}
