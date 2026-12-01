import { GetWorldExperienceMemoryMapItem, GetWorldExperienceMemoryMapItemFromJSON, GetWorldExperienceMemoryMapItemToJSON } from './GetWorldExperienceMemoryMapItem.ts';
export interface GetWorldExperienceMemoryMapByKeyResponse {
	data: GetWorldExperienceMemoryMapItem;
}
export function GetWorldExperienceMemoryMapByKeyResponseFromJSON(json: any): GetWorldExperienceMemoryMapByKeyResponse {
	return GetWorldExperienceMemoryMapByKeyResponseFromJSONTyped(json, false);
}
export function GetWorldExperienceMemoryMapByKeyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceMemoryMapByKeyResponse {
	if (json == null) return json;
	return {
		'data': GetWorldExperienceMemoryMapItemFromJSON(json['data']),
	};
}
export function GetWorldExperienceMemoryMapByKeyResponseToJSON(value?: GetWorldExperienceMemoryMapByKeyResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldExperienceMemoryMapItemToJSON(value.data),
	};
}
