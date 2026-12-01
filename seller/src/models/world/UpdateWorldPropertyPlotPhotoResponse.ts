import { UpdateWorldPropertyPlotPhotoResponseData, UpdateWorldPropertyPlotPhotoResponseDataFromJSON, UpdateWorldPropertyPlotPhotoResponseDataToJSON } from './UpdateWorldPropertyPlotPhotoResponseData.ts';
export interface UpdateWorldPropertyPlotPhotoResponse {
	data: UpdateWorldPropertyPlotPhotoResponseData;
}
export function UpdateWorldPropertyPlotPhotoResponseFromJSON(json: any): UpdateWorldPropertyPlotPhotoResponse {
	return UpdateWorldPropertyPlotPhotoResponseFromJSONTyped(json, false);
}
export function UpdateWorldPropertyPlotPhotoResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldPropertyPlotPhotoResponse {
	if (json == null) return json;
	return {
		'data': UpdateWorldPropertyPlotPhotoResponseDataFromJSON(json['data']),
	};
}
export function UpdateWorldPropertyPlotPhotoResponseToJSON(value?: UpdateWorldPropertyPlotPhotoResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateWorldPropertyPlotPhotoResponseDataToJSON(value.data),
	};
}
