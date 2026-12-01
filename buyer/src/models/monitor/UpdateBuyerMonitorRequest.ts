export interface UpdateBuyerMonitorRequest {
	name?: string;
	active?: boolean;
}
export function UpdateBuyerMonitorRequestFromJSON(json: any): UpdateBuyerMonitorRequest {
	return UpdateBuyerMonitorRequestFromJSONTyped(json, false);
}
export function UpdateBuyerMonitorRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerMonitorRequest {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
		'active': json['active'] ?? undefined,
	};
}
export function UpdateBuyerMonitorRequestToJSON(value?: UpdateBuyerMonitorRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'active': value.active,
	};
}
