import { GetWorldBadgeMineResponseDataItems, GetWorldBadgeMineResponseDataItemsFromJSON, GetWorldBadgeMineResponseDataItemsToJSON } from './GetWorldBadgeMineResponseDataItems.ts';
export interface GetWorldBadgeMineResponseData {
	showOnProfile: boolean;
	items: Array<GetWorldBadgeMineResponseDataItems>;
}
export function GetWorldBadgeMineResponseDataFromJSON(json: any): GetWorldBadgeMineResponseData {
	return GetWorldBadgeMineResponseDataFromJSONTyped(json, false);
}
export function GetWorldBadgeMineResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldBadgeMineResponseData {
	if (json == null) return json;
	return {
		'showOnProfile': json['showOnProfile'],
		'items': ((json['items'] as Array<any>).map(GetWorldBadgeMineResponseDataItemsFromJSON)),
	};
}
export function GetWorldBadgeMineResponseDataToJSON(value?: GetWorldBadgeMineResponseData | null): any {
	if (value == null) return value;
	return {
		'showOnProfile': value.showOnProfile,
		'items': ((value.items as Array<any>).map(GetWorldBadgeMineResponseDataItemsToJSON)),
	};
}
