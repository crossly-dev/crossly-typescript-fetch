export interface GetTaxonomyCategoryAspectResponseAspects {
	name: string;
	/** 'STRING' | 'NUMBER' | 'DATE' — eBay's dataType per aspect. */
	dataType: string;
	enumValues?: Array<string> | null;
	required: boolean;
	variesByAspect?: boolean | null;
	/** Helpful for client validation — max length when supplied. */
	maxLength?: number | null;
	/** Cardinality — SINGLE_VALUE / MULTIPLE_VALUES. */
	cardinality: string;
	selectionOnly: boolean;
}
export function GetTaxonomyCategoryAspectResponseAspectsFromJSON(json: any): GetTaxonomyCategoryAspectResponseAspects {
	return GetTaxonomyCategoryAspectResponseAspectsFromJSONTyped(json, false);
}
export function GetTaxonomyCategoryAspectResponseAspectsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTaxonomyCategoryAspectResponseAspects {
	if (json == null) return json;
	return {
		'name': json['name'],
		'dataType': json['dataType'],
		'enumValues': json['enumValues'] ?? undefined,
		'required': json['required'],
		'variesByAspect': json['variesByAspect'] ?? undefined,
		'maxLength': json['maxLength'] ?? undefined,
		'cardinality': json['cardinality'],
		'selectionOnly': json['selectionOnly'],
	};
}
export function GetTaxonomyCategoryAspectResponseAspectsToJSON(value?: GetTaxonomyCategoryAspectResponseAspects | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'dataType': value.dataType,
		'enumValues': value.enumValues,
		'required': value.required,
		'variesByAspect': value.variesByAspect,
		'maxLength': value.maxLength,
		'cardinality': value.cardinality,
		'selectionOnly': value.selectionOnly,
	};
}
