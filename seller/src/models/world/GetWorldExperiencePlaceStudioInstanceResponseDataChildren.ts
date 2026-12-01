export interface GetWorldExperiencePlaceStudioInstanceResponseDataChildren {
	name: string;
	_class: string;
}
export function GetWorldExperiencePlaceStudioInstanceResponseDataChildrenFromJSON(json: any): GetWorldExperiencePlaceStudioInstanceResponseDataChildren {
	return GetWorldExperiencePlaceStudioInstanceResponseDataChildrenFromJSONTyped(json, false);
}
export function GetWorldExperiencePlaceStudioInstanceResponseDataChildrenFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperiencePlaceStudioInstanceResponseDataChildren {
	if (json == null) return json;
	return {
		'name': json['name'],
		'_class': json['class'],
	};
}
export function GetWorldExperiencePlaceStudioInstanceResponseDataChildrenToJSON(value?: GetWorldExperiencePlaceStudioInstanceResponseDataChildren | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'class': value._class,
	};
}
