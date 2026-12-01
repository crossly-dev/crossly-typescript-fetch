import { GetWorldExperienceStoreResponseDataItems, GetWorldExperienceStoreResponseDataItemsFromJSON, GetWorldExperienceStoreResponseDataItemsToJSON } from './GetWorldExperienceStoreResponseDataItems.ts';
export interface GetWorldExperienceStoreResponseData {
	experienceId: string;
	items: Array<GetWorldExperienceStoreResponseDataItems>;
}
export function GetWorldExperienceStoreResponseDataFromJSON(json: any): GetWorldExperienceStoreResponseData {
	return GetWorldExperienceStoreResponseDataFromJSONTyped(json, false);
}
export function GetWorldExperienceStoreResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceStoreResponseData {
	if (json == null) return json;
	return {
		'experienceId': json['experienceId'],
		'items': ((json['items'] as Array<any>).map(GetWorldExperienceStoreResponseDataItemsFromJSON)),
	};
}
export function GetWorldExperienceStoreResponseDataToJSON(value?: GetWorldExperienceStoreResponseData | null): any {
	if (value == null) return value;
	return {
		'experienceId': value.experienceId,
		'items': ((value.items as Array<any>).map(GetWorldExperienceStoreResponseDataItemsToJSON)),
	};
}
