import { GetWorldExperienceShowcaseResponseDataShowcase, GetWorldExperienceShowcaseResponseDataShowcaseFromJSON, GetWorldExperienceShowcaseResponseDataShowcaseToJSON } from './GetWorldExperienceShowcaseResponseDataShowcase.ts';
export interface UpdateWorldExperienceShowcaseResponseData {
	showcase: Array<GetWorldExperienceShowcaseResponseDataShowcase>;
}
export function UpdateWorldExperienceShowcaseResponseDataFromJSON(json: any): UpdateWorldExperienceShowcaseResponseData {
	return UpdateWorldExperienceShowcaseResponseDataFromJSONTyped(json, false);
}
export function UpdateWorldExperienceShowcaseResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceShowcaseResponseData {
	if (json == null) return json;
	return {
		'showcase': ((json['showcase'] as Array<any>).map(GetWorldExperienceShowcaseResponseDataShowcaseFromJSON)),
	};
}
export function UpdateWorldExperienceShowcaseResponseDataToJSON(value?: UpdateWorldExperienceShowcaseResponseData | null): any {
	if (value == null) return value;
	return {
		'showcase': ((value.showcase as Array<any>).map(GetWorldExperienceShowcaseResponseDataShowcaseToJSON)),
	};
}
