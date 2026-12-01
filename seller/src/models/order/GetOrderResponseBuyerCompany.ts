export interface GetOrderResponseBuyerCompany {
	id?: string | null;
	name: string;
}
export function GetOrderResponseBuyerCompanyFromJSON(json: any): GetOrderResponseBuyerCompany {
	return GetOrderResponseBuyerCompanyFromJSONTyped(json, false);
}
export function GetOrderResponseBuyerCompanyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderResponseBuyerCompany {
	if (json == null) return json;
	return {
		'id': json['id'] ?? undefined,
		'name': json['name'],
	};
}
export function GetOrderResponseBuyerCompanyToJSON(value?: GetOrderResponseBuyerCompany | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
	};
}
