import { GetWorldExperiencePlaceStudioFindResponseDataItems, GetWorldExperiencePlaceStudioFindResponseDataItemsFromJSON, GetWorldExperiencePlaceStudioFindResponseDataItemsToJSON } from './GetWorldExperiencePlaceStudioFindResponseDataItems.ts';
export interface GetWorldExperiencePlaceStudioFindResponseData {
	seq: number;
	items: Array<GetWorldExperiencePlaceStudioFindResponseDataItems>;
}
export function GetWorldExperiencePlaceStudioFindResponseDataFromJSON(json: any): GetWorldExperiencePlaceStudioFindResponseData {
	return GetWorldExperiencePlaceStudioFindResponseDataFromJSONTyped(json, false);
}
export function GetWorldExperiencePlaceStudioFindResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperiencePlaceStudioFindResponseData {
	if (json == null) return json;
	return {
		'seq': json['seq'],
		'items': ((json['items'] as Array<any>).map(GetWorldExperiencePlaceStudioFindResponseDataItemsFromJSON)),
	};
}
export function GetWorldExperiencePlaceStudioFindResponseDataToJSON(value?: GetWorldExperiencePlaceStudioFindResponseData | null): any {
	if (value == null) return value;
	return {
		'seq': value.seq,
		'items': ((value.items as Array<any>).map(GetWorldExperiencePlaceStudioFindResponseDataItemsToJSON)),
	};
}
