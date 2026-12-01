import { GetStorefrontOnboardingResponseRequirementsMissingItem, GetStorefrontOnboardingResponseRequirementsMissingItemFromJSON, GetStorefrontOnboardingResponseRequirementsMissingItemToJSON } from './GetStorefrontOnboardingResponseRequirementsMissingItem.ts';
/** The listing gate, so the wizard and the inline "finish setup" panel agree. */
export interface GetStorefrontOnboardingResponseRequirements {
	ok: boolean;
	missing: Array<GetStorefrontOnboardingResponseRequirementsMissingItem>;
	fix: { [key: string]: any; };
}
export function GetStorefrontOnboardingResponseRequirementsFromJSON(json: any): GetStorefrontOnboardingResponseRequirements {
	return GetStorefrontOnboardingResponseRequirementsFromJSONTyped(json, false);
}
export function GetStorefrontOnboardingResponseRequirementsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontOnboardingResponseRequirements {
	if (json == null) return json;
	return {
		'ok': json['ok'],
		'missing': ((json['missing'] as Array<any>).map(GetStorefrontOnboardingResponseRequirementsMissingItemFromJSON)),
		'fix': json['fix'],
	};
}
export function GetStorefrontOnboardingResponseRequirementsToJSON(value?: GetStorefrontOnboardingResponseRequirements | null): any {
	if (value == null) return value;
	return {
		'ok': value.ok,
		'missing': ((value.missing as Array<any>).map(GetStorefrontOnboardingResponseRequirementsMissingItemToJSON)),
		'fix': value.fix,
	};
}
