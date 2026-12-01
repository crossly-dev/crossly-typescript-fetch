export interface GetOrderPlatformLabelOptionResponseOneOf1Services {
	id: string;
	name: string;
	carrier?: string | null;
}
export function GetOrderPlatformLabelOptionResponseOneOf1ServicesFromJSON(json: any): GetOrderPlatformLabelOptionResponseOneOf1Services {
	return GetOrderPlatformLabelOptionResponseOneOf1ServicesFromJSONTyped(json, false);
}
export function GetOrderPlatformLabelOptionResponseOneOf1ServicesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderPlatformLabelOptionResponseOneOf1Services {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'carrier': json['carrier'] ?? undefined,
	};
}
export function GetOrderPlatformLabelOptionResponseOneOf1ServicesToJSON(value?: GetOrderPlatformLabelOptionResponseOneOf1Services | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'carrier': value.carrier,
	};
}
