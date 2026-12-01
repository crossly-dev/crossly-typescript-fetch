import { GetTaxonomyRequiredFieldResponseInlineAspects, GetTaxonomyRequiredFieldResponseInlineAspectsFromJSON, GetTaxonomyRequiredFieldResponseInlineAspectsToJSON } from './GetTaxonomyRequiredFieldResponseInlineAspects.ts';
import { GetTaxonomyRequiredFieldResponseRequiredFields, GetTaxonomyRequiredFieldResponseRequiredFieldsFromJSON, GetTaxonomyRequiredFieldResponseRequiredFieldsToJSON } from './GetTaxonomyRequiredFieldResponseRequiredFields.ts';
export interface GetTaxonomyRequiredFieldResponse {
	platform: GetTaxonomyRequiredFieldResponsePlatformEnum;
	requiredFields: Array<GetTaxonomyRequiredFieldResponseRequiredFields>;
	inlineAspects: Array<GetTaxonomyRequiredFieldResponseInlineAspects>;
}
export enum GetTaxonomyRequiredFieldResponsePlatformEnum {
	Ebay = 'ebay',
	Etsy = 'etsy',
	Poshmark = 'poshmark',
	Mercari = 'mercari',
	Facebook = 'facebook',
	Depop = 'depop',
	Grailed = 'grailed',
	Vinted = 'vinted',
	Whatnot = 'whatnot',
	Vestiaire = 'vestiaire',
	Offerup = 'offerup',
	Curtsy = 'curtsy'
}
export function GetTaxonomyRequiredFieldResponseFromJSON(json: any): GetTaxonomyRequiredFieldResponse {
	return GetTaxonomyRequiredFieldResponseFromJSONTyped(json, false);
}
export function GetTaxonomyRequiredFieldResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTaxonomyRequiredFieldResponse {
	if (json == null) return json;
	return {
		'platform': json['platform'],
		'requiredFields': ((json['requiredFields'] as Array<any>).map(GetTaxonomyRequiredFieldResponseRequiredFieldsFromJSON)),
		'inlineAspects': ((json['inlineAspects'] as Array<any>).map(GetTaxonomyRequiredFieldResponseInlineAspectsFromJSON)),
	};
}
export function GetTaxonomyRequiredFieldResponseToJSON(value?: GetTaxonomyRequiredFieldResponse | null): any {
	if (value == null) return value;
	return {
		'platform': value.platform,
		'requiredFields': ((value.requiredFields as Array<any>).map(GetTaxonomyRequiredFieldResponseRequiredFieldsToJSON)),
		'inlineAspects': ((value.inlineAspects as Array<any>).map(GetTaxonomyRequiredFieldResponseInlineAspectsToJSON)),
	};
}
