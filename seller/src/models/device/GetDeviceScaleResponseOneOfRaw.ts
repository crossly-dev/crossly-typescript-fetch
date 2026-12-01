export interface GetDeviceScaleResponseOneOfRaw {
	value: number;
	unit: GetDeviceScaleResponseOneOfRawUnitEnum;
}
export enum GetDeviceScaleResponseOneOfRawUnitEnum {
	G = 'g',
	Kg = 'kg',
	Oz = 'oz',
	Lb = 'lb'
}
export function GetDeviceScaleResponseOneOfRawFromJSON(json: any): GetDeviceScaleResponseOneOfRaw {
	return GetDeviceScaleResponseOneOfRawFromJSONTyped(json, false);
}
export function GetDeviceScaleResponseOneOfRawFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeviceScaleResponseOneOfRaw {
	if (json == null) return json;
	return {
		'value': json['value'],
		'unit': json['unit'],
	};
}
export function GetDeviceScaleResponseOneOfRawToJSON(value?: GetDeviceScaleResponseOneOfRaw | null): any {
	if (value == null) return value;
	return {
		'value': value.value,
		'unit': value.unit,
	};
}
