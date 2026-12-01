import { GetWorldBadgeMineResponseDataItems, GetWorldBadgeMineResponseDataItemsFromJSON, GetWorldBadgeMineResponseDataItemsToJSON } from './GetWorldBadgeMineResponseDataItems.ts';
export interface GetWorldPlayerBadgeResponseData {
	shown: boolean;
	items: Array<GetWorldBadgeMineResponseDataItems>;
}
export function GetWorldPlayerBadgeResponseDataFromJSON(json: any): GetWorldPlayerBadgeResponseData {
	return GetWorldPlayerBadgeResponseDataFromJSONTyped(json, false);
}
export function GetWorldPlayerBadgeResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPlayerBadgeResponseData {
	if (json == null) return json;
	return {
		'shown': json['shown'],
		'items': ((json['items'] as Array<any>).map(GetWorldBadgeMineResponseDataItemsFromJSON)),
	};
}
export function GetWorldPlayerBadgeResponseDataToJSON(value?: GetWorldPlayerBadgeResponseData | null): any {
	if (value == null) return value;
	return {
		'shown': value.shown,
		'items': ((value.items as Array<any>).map(GetWorldBadgeMineResponseDataItemsToJSON)),
	};
}
