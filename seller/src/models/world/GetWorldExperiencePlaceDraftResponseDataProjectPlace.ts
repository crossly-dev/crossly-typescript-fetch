export interface GetWorldExperiencePlaceDraftResponseDataProjectPlace {
	format: string;
	services: { [key: string]: any; };
}
export function GetWorldExperiencePlaceDraftResponseDataProjectPlaceFromJSON(json: any): GetWorldExperiencePlaceDraftResponseDataProjectPlace {
	return GetWorldExperiencePlaceDraftResponseDataProjectPlaceFromJSONTyped(json, false);
}
export function GetWorldExperiencePlaceDraftResponseDataProjectPlaceFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperiencePlaceDraftResponseDataProjectPlace {
	if (json == null) return json;
	return {
		'format': json['format'],
		'services': json['services'],
	};
}
export function GetWorldExperiencePlaceDraftResponseDataProjectPlaceToJSON(value?: GetWorldExperiencePlaceDraftResponseDataProjectPlace | null): any {
	if (value == null) return value;
	return {
		'format': value.format,
		'services': value.services,
	};
}
