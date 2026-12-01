export interface GetShowroomCatalogResponseDataSizes {
	value: string;
	width?: number | null;
	depth?: number | null;
}
export function GetShowroomCatalogResponseDataSizesFromJSON(json: any): GetShowroomCatalogResponseDataSizes {
	return GetShowroomCatalogResponseDataSizesFromJSONTyped(json, false);
}
export function GetShowroomCatalogResponseDataSizesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetShowroomCatalogResponseDataSizes {
	if (json == null) return json;
	return {
		'value': json['value'],
		'width': json['width'] ?? undefined,
		'depth': json['depth'] ?? undefined,
	};
}
export function GetShowroomCatalogResponseDataSizesToJSON(value?: GetShowroomCatalogResponseDataSizes | null): any {
	if (value == null) return value;
	return {
		'value': value.value,
		'width': value.width,
		'depth': value.depth,
	};
}
