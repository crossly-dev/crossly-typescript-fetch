import { DeleteWorldPropertyPlotShowroomResponseData, DeleteWorldPropertyPlotShowroomResponseDataFromJSON, DeleteWorldPropertyPlotShowroomResponseDataToJSON } from './DeleteWorldPropertyPlotShowroomResponseData.ts';
export interface DeleteWorldPropertyPlotShowroomResponse {
	data: DeleteWorldPropertyPlotShowroomResponseData;
}
export function DeleteWorldPropertyPlotShowroomResponseFromJSON(json: any): DeleteWorldPropertyPlotShowroomResponse {
	return DeleteWorldPropertyPlotShowroomResponseFromJSONTyped(json, false);
}
export function DeleteWorldPropertyPlotShowroomResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldPropertyPlotShowroomResponse {
	if (json == null) return json;
	return {
		'data': DeleteWorldPropertyPlotShowroomResponseDataFromJSON(json['data']),
	};
}
export function DeleteWorldPropertyPlotShowroomResponseToJSON(value?: DeleteWorldPropertyPlotShowroomResponse | null): any {
	if (value == null) return value;
	return {
		'data': DeleteWorldPropertyPlotShowroomResponseDataToJSON(value.data),
	};
}
