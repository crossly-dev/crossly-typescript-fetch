/** Set when the scan was a serial or a passport. */
export interface CreateOrderPackScanResponseOneOfUnit {
	unitId: string;
	serial?: string | null;
	passportCode?: string | null;
	/** How many units the order now has attached. */
	unitsPacked: number;
}
export function CreateOrderPackScanResponseOneOfUnitFromJSON(json: any): CreateOrderPackScanResponseOneOfUnit {
	return CreateOrderPackScanResponseOneOfUnitFromJSONTyped(json, false);
}
export function CreateOrderPackScanResponseOneOfUnitFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderPackScanResponseOneOfUnit {
	if (json == null) return json;
	return {
		'unitId': json['unitId'],
		'serial': json['serial'] ?? undefined,
		'passportCode': json['passportCode'] ?? undefined,
		'unitsPacked': json['unitsPacked'],
	};
}
export function CreateOrderPackScanResponseOneOfUnitToJSON(value?: CreateOrderPackScanResponseOneOfUnit | null): any {
	if (value == null) return value;
	return {
		'unitId': value.unitId,
		'serial': value.serial,
		'passportCode': value.passportCode,
		'unitsPacked': value.unitsPacked,
	};
}
