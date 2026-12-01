export interface GetWorldInteractiveDesignResponseDataValidationStats {
	bytes: number;
	elements: number;
	scripts: number;
	assets: Array<string>;
}
export function GetWorldInteractiveDesignResponseDataValidationStatsFromJSON(json: any): GetWorldInteractiveDesignResponseDataValidationStats {
	return GetWorldInteractiveDesignResponseDataValidationStatsFromJSONTyped(json, false);
}
export function GetWorldInteractiveDesignResponseDataValidationStatsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldInteractiveDesignResponseDataValidationStats {
	if (json == null) return json;
	return {
		'bytes': json['bytes'],
		'elements': json['elements'],
		'scripts': json['scripts'],
		'assets': json['assets'],
	};
}
export function GetWorldInteractiveDesignResponseDataValidationStatsToJSON(value?: GetWorldInteractiveDesignResponseDataValidationStats | null): any {
	if (value == null) return value;
	return {
		'bytes': value.bytes,
		'elements': value.elements,
		'scripts': value.scripts,
		'assets': value.assets,
	};
}
