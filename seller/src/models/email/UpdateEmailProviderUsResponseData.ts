import { UpdateEmailProviderUsResponseDataUsesItem, UpdateEmailProviderUsResponseDataUsesItemFromJSON, UpdateEmailProviderUsResponseDataUsesItemToJSON } from './UpdateEmailProviderUsResponseDataUsesItem.ts';
export interface UpdateEmailProviderUsResponseData {
	id: string;
	uses: Array<UpdateEmailProviderUsResponseDataUsesItem>;
}
export function UpdateEmailProviderUsResponseDataFromJSON(json: any): UpdateEmailProviderUsResponseData {
	return UpdateEmailProviderUsResponseDataFromJSONTyped(json, false);
}
export function UpdateEmailProviderUsResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateEmailProviderUsResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'uses': ((json['uses'] as Array<any>).map(UpdateEmailProviderUsResponseDataUsesItemFromJSON)),
	};
}
export function UpdateEmailProviderUsResponseDataToJSON(value?: UpdateEmailProviderUsResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'uses': ((value.uses as Array<any>).map(UpdateEmailProviderUsResponseDataUsesItemToJSON)),
	};
}
