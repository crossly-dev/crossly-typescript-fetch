import { ListWorldExperienceRewardTopupsItem, ListWorldExperienceRewardTopupsItemFromJSON, ListWorldExperienceRewardTopupsItemToJSON } from './ListWorldExperienceRewardTopupsItem.ts';
export interface CreateWorldExperienceRewardTopupResponse {
	data: ListWorldExperienceRewardTopupsItem;
}
export function CreateWorldExperienceRewardTopupResponseFromJSON(json: any): CreateWorldExperienceRewardTopupResponse {
	return CreateWorldExperienceRewardTopupResponseFromJSONTyped(json, false);
}
export function CreateWorldExperienceRewardTopupResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceRewardTopupResponse {
	if (json == null) return json;
	return {
		'data': ListWorldExperienceRewardTopupsItemFromJSON(json['data']),
	};
}
export function CreateWorldExperienceRewardTopupResponseToJSON(value?: CreateWorldExperienceRewardTopupResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListWorldExperienceRewardTopupsItemToJSON(value.data),
	};
}
