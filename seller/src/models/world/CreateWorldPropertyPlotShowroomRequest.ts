export interface CreateWorldPropertyPlotShowroomRequest {
	showroomId: string;
}
export function CreateWorldPropertyPlotShowroomRequestFromJSON(json: any): CreateWorldPropertyPlotShowroomRequest {
	return CreateWorldPropertyPlotShowroomRequestFromJSONTyped(json, false);
}
export function CreateWorldPropertyPlotShowroomRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPropertyPlotShowroomRequest {
	if (json == null) return json;
	return {
		'showroomId': json['showroomId'],
	};
}
export function CreateWorldPropertyPlotShowroomRequestToJSON(value?: CreateWorldPropertyPlotShowroomRequest | null): any {
	if (value == null) return value;
	return {
		'showroomId': value.showroomId,
	};
}
