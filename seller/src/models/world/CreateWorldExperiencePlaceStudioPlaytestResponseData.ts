import { CreateWorldExperiencePlaceStudioPlaytestResponseDataJoin, CreateWorldExperiencePlaceStudioPlaytestResponseDataJoinFromJSON, CreateWorldExperiencePlaceStudioPlaytestResponseDataJoinToJSON } from './CreateWorldExperiencePlaceStudioPlaytestResponseDataJoin.ts';
import { ListWorldExperiencePlaceVersionsItem, ListWorldExperiencePlaceVersionsItemFromJSON, ListWorldExperiencePlaceVersionsItemToJSON } from './ListWorldExperiencePlaceVersionsItem.ts';
export interface CreateWorldExperiencePlaceStudioPlaytestResponseData {
	outputCursor: number;
	next: string;
	version: ListWorldExperiencePlaceVersionsItem;
	join: CreateWorldExperiencePlaceStudioPlaytestResponseDataJoin;
}
export function CreateWorldExperiencePlaceStudioPlaytestResponseDataFromJSON(json: any): CreateWorldExperiencePlaceStudioPlaytestResponseData {
	return CreateWorldExperiencePlaceStudioPlaytestResponseDataFromJSONTyped(json, false);
}
export function CreateWorldExperiencePlaceStudioPlaytestResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceStudioPlaytestResponseData {
	if (json == null) return json;
	return {
		'outputCursor': json['outputCursor'],
		'next': json['next'],
		'version': ListWorldExperiencePlaceVersionsItemFromJSON(json['version']),
		'join': CreateWorldExperiencePlaceStudioPlaytestResponseDataJoinFromJSON(json['join']),
	};
}
export function CreateWorldExperiencePlaceStudioPlaytestResponseDataToJSON(value?: CreateWorldExperiencePlaceStudioPlaytestResponseData | null): any {
	if (value == null) return value;
	return {
		'outputCursor': value.outputCursor,
		'next': value.next,
		'version': ListWorldExperiencePlaceVersionsItemToJSON(value.version),
		'join': CreateWorldExperiencePlaceStudioPlaytestResponseDataJoinToJSON(value.join),
	};
}
