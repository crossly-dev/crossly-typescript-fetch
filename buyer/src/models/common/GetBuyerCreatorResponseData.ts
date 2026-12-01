import { GetBuyerCreatorResponseDataCreator, GetBuyerCreatorResponseDataCreatorFromJSON, GetBuyerCreatorResponseDataCreatorToJSON } from './GetBuyerCreatorResponseDataCreator.ts';
export interface GetBuyerCreatorResponseData {
	creator: GetBuyerCreatorResponseDataCreator;
	shelves: Array<{ [key: string]: any; }>;
}
export function GetBuyerCreatorResponseDataFromJSON(json: any): GetBuyerCreatorResponseData {
	return GetBuyerCreatorResponseDataFromJSONTyped(json, false);
}
export function GetBuyerCreatorResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCreatorResponseData {
	if (json == null) return json;
	return {
		'creator': GetBuyerCreatorResponseDataCreatorFromJSON(json['creator']),
		'shelves': json['shelves'],
	};
}
export function GetBuyerCreatorResponseDataToJSON(value?: GetBuyerCreatorResponseData | null): any {
	if (value == null) return value;
	return {
		'creator': GetBuyerCreatorResponseDataCreatorToJSON(value.creator),
		'shelves': value.shelves,
	};
}
