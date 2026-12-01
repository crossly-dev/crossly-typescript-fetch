export interface GetWorldExperiencePlaceStudioFindResponseDataItems {
	path: string;
	id: string;
	_class: string;
}
export function GetWorldExperiencePlaceStudioFindResponseDataItemsFromJSON(json: any): GetWorldExperiencePlaceStudioFindResponseDataItems {
	return GetWorldExperiencePlaceStudioFindResponseDataItemsFromJSONTyped(json, false);
}
export function GetWorldExperiencePlaceStudioFindResponseDataItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperiencePlaceStudioFindResponseDataItems {
	if (json == null) return json;
	return {
		'path': json['path'],
		'id': json['id'],
		'_class': json['class'],
	};
}
export function GetWorldExperiencePlaceStudioFindResponseDataItemsToJSON(value?: GetWorldExperiencePlaceStudioFindResponseDataItems | null): any {
	if (value == null) return value;
	return {
		'path': value.path,
		'id': value.id,
		'class': value._class,
	};
}
