export interface UpdateWorldConventionMyBoothResponse {
	listingIds: Array<string>;
	capacity: number;
}
export function UpdateWorldConventionMyBoothResponseFromJSON(json: any): UpdateWorldConventionMyBoothResponse {
	return UpdateWorldConventionMyBoothResponseFromJSONTyped(json, false);
}
export function UpdateWorldConventionMyBoothResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldConventionMyBoothResponse {
	if (json == null) return json;
	return {
		'listingIds': json['listingIds'],
		'capacity': json['capacity'],
	};
}
export function UpdateWorldConventionMyBoothResponseToJSON(value?: UpdateWorldConventionMyBoothResponse | null): any {
	if (value == null) return value;
	return {
		'listingIds': value.listingIds,
		'capacity': value.capacity,
	};
}
