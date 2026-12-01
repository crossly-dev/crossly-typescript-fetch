import { GetTaxonomyCategoryAspectResponseAspects, GetTaxonomyCategoryAspectResponseAspectsFromJSON, GetTaxonomyCategoryAspectResponseAspectsToJSON } from './GetTaxonomyCategoryAspectResponseAspects.ts';
export interface GetTaxonomyCategoryAspectResponse {
	aspects: Array<GetTaxonomyCategoryAspectResponseAspects>;
}
export function GetTaxonomyCategoryAspectResponseFromJSON(json: any): GetTaxonomyCategoryAspectResponse {
	return GetTaxonomyCategoryAspectResponseFromJSONTyped(json, false);
}
export function GetTaxonomyCategoryAspectResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTaxonomyCategoryAspectResponse {
	if (json == null) return json;
	return {
		'aspects': ((json['aspects'] as Array<any>).map(GetTaxonomyCategoryAspectResponseAspectsFromJSON)),
	};
}
export function GetTaxonomyCategoryAspectResponseToJSON(value?: GetTaxonomyCategoryAspectResponse | null): any {
	if (value == null) return value;
	return {
		'aspects': ((value.aspects as Array<any>).map(GetTaxonomyCategoryAspectResponseAspectsToJSON)),
	};
}
