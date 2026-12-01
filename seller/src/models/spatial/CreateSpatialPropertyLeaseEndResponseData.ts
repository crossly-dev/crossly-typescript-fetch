export interface CreateSpatialPropertyLeaseEndResponseData {
	ended: boolean;
}
export function CreateSpatialPropertyLeaseEndResponseDataFromJSON(json: any): CreateSpatialPropertyLeaseEndResponseData {
	return CreateSpatialPropertyLeaseEndResponseDataFromJSONTyped(json, false);
}
export function CreateSpatialPropertyLeaseEndResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialPropertyLeaseEndResponseData {
	if (json == null) return json;
	return {
		'ended': json['ended'],
	};
}
export function CreateSpatialPropertyLeaseEndResponseDataToJSON(value?: CreateSpatialPropertyLeaseEndResponseData | null): any {
	if (value == null) return value;
	return {
		'ended': value.ended,
	};
}
