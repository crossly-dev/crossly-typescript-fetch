import { GetWorldStandResponseDataStands, GetWorldStandResponseDataStandsFromJSON, GetWorldStandResponseDataStandsToJSON } from './GetWorldStandResponseDataStands.ts';
export interface GetWorldStandResponseData {
	/** The place as the drop config stores it (null = the shop). */
	placeSlug?: string | null;
	/** The showroom whose fixtures are the stands; null when the plot has no showroom on it yet. */
	showroomId?: string | null;
	stands: Array<GetWorldStandResponseDataStands>;
}
export function GetWorldStandResponseDataFromJSON(json: any): GetWorldStandResponseData {
	return GetWorldStandResponseDataFromJSONTyped(json, false);
}
export function GetWorldStandResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldStandResponseData {
	if (json == null) return json;
	return {
		'placeSlug': json['placeSlug'] ?? undefined,
		'showroomId': json['showroomId'] ?? undefined,
		'stands': ((json['stands'] as Array<any>).map(GetWorldStandResponseDataStandsFromJSON)),
	};
}
export function GetWorldStandResponseDataToJSON(value?: GetWorldStandResponseData | null): any {
	if (value == null) return value;
	return {
		'placeSlug': value.placeSlug,
		'showroomId': value.showroomId,
		'stands': ((value.stands as Array<any>).map(GetWorldStandResponseDataStandsToJSON)),
	};
}
