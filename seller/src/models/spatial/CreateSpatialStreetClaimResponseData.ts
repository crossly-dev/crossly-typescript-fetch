export interface CreateSpatialStreetClaimResponseData {
	index: number;
	address: string;
}
export function CreateSpatialStreetClaimResponseDataFromJSON(json: any): CreateSpatialStreetClaimResponseData {
	return CreateSpatialStreetClaimResponseDataFromJSONTyped(json, false);
}
export function CreateSpatialStreetClaimResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialStreetClaimResponseData {
	if (json == null) return json;
	return {
		'index': json['index'],
		'address': json['address'],
	};
}
export function CreateSpatialStreetClaimResponseDataToJSON(value?: CreateSpatialStreetClaimResponseData | null): any {
	if (value == null) return value;
	return {
		'index': value.index,
		'address': value.address,
	};
}
