export interface GetStorefrontRequirementResponseDataRequirements {
	id: GetStorefrontRequirementResponseDataRequirementsIdEnum;
	label: string;
	url: string;
}
export enum GetStorefrontRequirementResponseDataRequirementsIdEnum {
	Payouts = 'payouts',
	ReturnPolicy = 'return_policy',
	ShipFrom = 'ship_from',
	ShippingPolicy = 'shipping_policy'
}
export function GetStorefrontRequirementResponseDataRequirementsFromJSON(json: any): GetStorefrontRequirementResponseDataRequirements {
	return GetStorefrontRequirementResponseDataRequirementsFromJSONTyped(json, false);
}
export function GetStorefrontRequirementResponseDataRequirementsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontRequirementResponseDataRequirements {
	if (json == null) return json;
	return {
		'id': json['id'],
		'label': json['label'],
		'url': json['url'],
	};
}
export function GetStorefrontRequirementResponseDataRequirementsToJSON(value?: GetStorefrontRequirementResponseDataRequirements | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'label': value.label,
		'url': value.url,
	};
}
