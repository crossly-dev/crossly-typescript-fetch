export interface CreateShowroomPlacementRequest {
	plotId: string;
}
export function CreateShowroomPlacementRequestFromJSON(json: any): CreateShowroomPlacementRequest {
	return CreateShowroomPlacementRequestFromJSONTyped(json, false);
}
export function CreateShowroomPlacementRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateShowroomPlacementRequest {
	if (json == null) return json;
	return {
		'plotId': json['plotId'],
	};
}
export function CreateShowroomPlacementRequestToJSON(value?: CreateShowroomPlacementRequest | null): any {
	if (value == null) return value;
	return {
		'plotId': value.plotId,
	};
}
