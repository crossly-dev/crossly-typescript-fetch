export interface CreateVariationGroupGenerateMatrixRequestAxes {
	name: string;
	values: Array<string>;
}
export function CreateVariationGroupGenerateMatrixRequestAxesFromJSON(json: any): CreateVariationGroupGenerateMatrixRequestAxes {
	return CreateVariationGroupGenerateMatrixRequestAxesFromJSONTyped(json, false);
}
export function CreateVariationGroupGenerateMatrixRequestAxesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVariationGroupGenerateMatrixRequestAxes {
	if (json == null) return json;
	return {
		'name': json['name'],
		'values': json['values'],
	};
}
export function CreateVariationGroupGenerateMatrixRequestAxesToJSON(value?: CreateVariationGroupGenerateMatrixRequestAxes | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'values': value.values,
	};
}
