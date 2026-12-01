import { ListWorldExperiencePlacePublishesItem, ListWorldExperiencePlacePublishesItemFromJSON, ListWorldExperiencePlacePublishesItemToJSON } from '../world/ListWorldExperiencePlacePublishesItem.ts';
export interface WorldExperienceResponse2 {
	data: ListWorldExperiencePlacePublishesItem;
}
export function WorldExperienceResponse2FromJSON(json: any): WorldExperienceResponse2 {
	return WorldExperienceResponse2FromJSONTyped(json, false);
}
export function WorldExperienceResponse2FromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldExperienceResponse2 {
	if (json == null) return json;
	return {
		'data': ListWorldExperiencePlacePublishesItemFromJSON(json['data']),
	};
}
export function WorldExperienceResponse2ToJSON(value?: WorldExperienceResponse2 | null): any {
	if (value == null) return value;
	return {
		'data': ListWorldExperiencePlacePublishesItemToJSON(value.data),
	};
}
