import { GetWorldExperienceShowcaseResponseDataShowcase, GetWorldExperienceShowcaseResponseDataShowcaseFromJSON, GetWorldExperienceShowcaseResponseDataShowcaseToJSON } from './GetWorldExperienceShowcaseResponseDataShowcase.ts';
export interface GetWorldExperienceShowcaseResponseData {
	showcase: Array<GetWorldExperienceShowcaseResponseDataShowcase>;
	candidates: Array<GetWorldExperienceShowcaseResponseDataShowcase>;
}
export function GetWorldExperienceShowcaseResponseDataFromJSON(json: any): GetWorldExperienceShowcaseResponseData {
	return GetWorldExperienceShowcaseResponseDataFromJSONTyped(json, false);
}
export function GetWorldExperienceShowcaseResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceShowcaseResponseData {
	if (json == null) return json;
	return {
		'showcase': ((json['showcase'] as Array<any>).map(GetWorldExperienceShowcaseResponseDataShowcaseFromJSON)),
		'candidates': ((json['candidates'] as Array<any>).map(GetWorldExperienceShowcaseResponseDataShowcaseFromJSON)),
	};
}
export function GetWorldExperienceShowcaseResponseDataToJSON(value?: GetWorldExperienceShowcaseResponseData | null): any {
	if (value == null) return value;
	return {
		'showcase': ((value.showcase as Array<any>).map(GetWorldExperienceShowcaseResponseDataShowcaseToJSON)),
		'candidates': ((value.candidates as Array<any>).map(GetWorldExperienceShowcaseResponseDataShowcaseToJSON)),
	};
}
