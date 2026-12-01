import { CreateShowroomPlacementResponseDataPlacements, CreateShowroomPlacementResponseDataPlacementsFromJSON, CreateShowroomPlacementResponseDataPlacementsToJSON } from '../showroom/CreateShowroomPlacementResponseDataPlacements.ts';
export interface CreateWorldPropertyPlotShowroomResponse {
	data: CreateShowroomPlacementResponseDataPlacements;
}
export function CreateWorldPropertyPlotShowroomResponseFromJSON(json: any): CreateWorldPropertyPlotShowroomResponse {
	return CreateWorldPropertyPlotShowroomResponseFromJSONTyped(json, false);
}
export function CreateWorldPropertyPlotShowroomResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPropertyPlotShowroomResponse {
	if (json == null) return json;
	return {
		'data': CreateShowroomPlacementResponseDataPlacementsFromJSON(json['data']),
	};
}
export function CreateWorldPropertyPlotShowroomResponseToJSON(value?: CreateWorldPropertyPlotShowroomResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateShowroomPlacementResponseDataPlacementsToJSON(value.data),
	};
}
