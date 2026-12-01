export interface DeleteCustomChannelResponseData {
	deleted: boolean;
	id: string;
	removedListings: number;
}
export function DeleteCustomChannelResponseDataFromJSON(json: any): DeleteCustomChannelResponseData {
	return DeleteCustomChannelResponseDataFromJSONTyped(json, false);
}
export function DeleteCustomChannelResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteCustomChannelResponseData {
	if (json == null) return json;
	return {
		'deleted': json['deleted'],
		'id': json['id'],
		'removedListings': json['removedListings'],
	};
}
export function DeleteCustomChannelResponseDataToJSON(value?: DeleteCustomChannelResponseData | null): any {
	if (value == null) return value;
	return {
		'deleted': value.deleted,
		'id': value.id,
		'removedListings': value.removedListings,
	};
}
