import { CreateShowroomPlacementResponseDataPlacements, CreateShowroomPlacementResponseDataPlacementsFromJSON, CreateShowroomPlacementResponseDataPlacementsToJSON } from './CreateShowroomPlacementResponseDataPlacements.ts';
import { GetShowroomPlacementResponseDataAvailable, GetShowroomPlacementResponseDataAvailableFromJSON, GetShowroomPlacementResponseDataAvailableToJSON } from './GetShowroomPlacementResponseDataAvailable.ts';
export interface GetShowroomPlacementResponseData {
	placements: Array<CreateShowroomPlacementResponseDataPlacements>;
	available: Array<GetShowroomPlacementResponseDataAvailable>;
}
export function GetShowroomPlacementResponseDataFromJSON(json: any): GetShowroomPlacementResponseData {
	return GetShowroomPlacementResponseDataFromJSONTyped(json, false);
}
export function GetShowroomPlacementResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetShowroomPlacementResponseData {
	if (json == null) return json;
	return {
		'placements': ((json['placements'] as Array<any>).map(CreateShowroomPlacementResponseDataPlacementsFromJSON)),
		'available': ((json['available'] as Array<any>).map(GetShowroomPlacementResponseDataAvailableFromJSON)),
	};
}
export function GetShowroomPlacementResponseDataToJSON(value?: GetShowroomPlacementResponseData | null): any {
	if (value == null) return value;
	return {
		'placements': ((value.placements as Array<any>).map(CreateShowroomPlacementResponseDataPlacementsToJSON)),
		'available': ((value.available as Array<any>).map(GetShowroomPlacementResponseDataAvailableToJSON)),
	};
}
