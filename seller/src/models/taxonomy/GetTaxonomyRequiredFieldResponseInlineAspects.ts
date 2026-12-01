export interface GetTaxonomyRequiredFieldResponseInlineAspects {
	selectionOnly: boolean;
}
export function GetTaxonomyRequiredFieldResponseInlineAspectsFromJSON(json: any): GetTaxonomyRequiredFieldResponseInlineAspects {
	return GetTaxonomyRequiredFieldResponseInlineAspectsFromJSONTyped(json, false);
}
export function GetTaxonomyRequiredFieldResponseInlineAspectsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTaxonomyRequiredFieldResponseInlineAspects {
	if (json == null) return json;
	return {
		'selectionOnly': json['selectionOnly'],
	};
}
export function GetTaxonomyRequiredFieldResponseInlineAspectsToJSON(value?: GetTaxonomyRequiredFieldResponseInlineAspects | null): any {
	if (value == null) return value;
	return {
		'selectionOnly': value.selectionOnly,
	};
}
