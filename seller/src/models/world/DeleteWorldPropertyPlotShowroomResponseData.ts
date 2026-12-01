export interface DeleteWorldPropertyPlotShowroomResponseData {
	unassigned: boolean;
	showroomId?: string | null;
}
export function DeleteWorldPropertyPlotShowroomResponseDataFromJSON(json: any): DeleteWorldPropertyPlotShowroomResponseData {
	return DeleteWorldPropertyPlotShowroomResponseDataFromJSONTyped(json, false);
}
export function DeleteWorldPropertyPlotShowroomResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldPropertyPlotShowroomResponseData {
	if (json == null) return json;
	return {
		'unassigned': json['unassigned'],
		'showroomId': json['showroomId'] ?? undefined,
	};
}
export function DeleteWorldPropertyPlotShowroomResponseDataToJSON(value?: DeleteWorldPropertyPlotShowroomResponseData | null): any {
	if (value == null) return value;
	return {
		'unassigned': value.unassigned,
		'showroomId': value.showroomId,
	};
}
