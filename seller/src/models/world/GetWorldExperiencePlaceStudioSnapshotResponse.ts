import { GetWorldExperiencePlaceStudioSnapshotResponseData, GetWorldExperiencePlaceStudioSnapshotResponseDataFromJSON, GetWorldExperiencePlaceStudioSnapshotResponseDataToJSON } from './GetWorldExperiencePlaceStudioSnapshotResponseData.ts';
export interface GetWorldExperiencePlaceStudioSnapshotResponse {
	data: GetWorldExperiencePlaceStudioSnapshotResponseData;
}
export function GetWorldExperiencePlaceStudioSnapshotResponseFromJSON(json: any): GetWorldExperiencePlaceStudioSnapshotResponse {
	return GetWorldExperiencePlaceStudioSnapshotResponseFromJSONTyped(json, false);
}
export function GetWorldExperiencePlaceStudioSnapshotResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperiencePlaceStudioSnapshotResponse {
	if (json == null) return json;
	return {
		'data': GetWorldExperiencePlaceStudioSnapshotResponseDataFromJSON(json['data']),
	};
}
export function GetWorldExperiencePlaceStudioSnapshotResponseToJSON(value?: GetWorldExperiencePlaceStudioSnapshotResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldExperiencePlaceStudioSnapshotResponseDataToJSON(value.data),
	};
}
