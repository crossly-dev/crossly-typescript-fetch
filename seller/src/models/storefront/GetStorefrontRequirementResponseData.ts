import { GetStorefrontRequirementResponseDataMissingItem, GetStorefrontRequirementResponseDataMissingItemFromJSON, GetStorefrontRequirementResponseDataMissingItemToJSON } from './GetStorefrontRequirementResponseDataMissingItem.ts';
import { GetStorefrontRequirementResponseDataRequirements, GetStorefrontRequirementResponseDataRequirementsFromJSON, GetStorefrontRequirementResponseDataRequirementsToJSON } from './GetStorefrontRequirementResponseDataRequirements.ts';
export interface GetStorefrontRequirementResponseData {
	ok: boolean;
	missing: Array<GetStorefrontRequirementResponseDataMissingItem>;
	fix: { [key: string]: any; };
	requirements: Array<GetStorefrontRequirementResponseDataRequirements>;
}
export function GetStorefrontRequirementResponseDataFromJSON(json: any): GetStorefrontRequirementResponseData {
	return GetStorefrontRequirementResponseDataFromJSONTyped(json, false);
}
export function GetStorefrontRequirementResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontRequirementResponseData {
	if (json == null) return json;
	return {
		'ok': json['ok'],
		'missing': ((json['missing'] as Array<any>).map(GetStorefrontRequirementResponseDataMissingItemFromJSON)),
		'fix': json['fix'],
		'requirements': ((json['requirements'] as Array<any>).map(GetStorefrontRequirementResponseDataRequirementsFromJSON)),
	};
}
export function GetStorefrontRequirementResponseDataToJSON(value?: GetStorefrontRequirementResponseData | null): any {
	if (value == null) return value;
	return {
		'ok': value.ok,
		'missing': ((value.missing as Array<any>).map(GetStorefrontRequirementResponseDataMissingItemToJSON)),
		'fix': value.fix,
		'requirements': ((value.requirements as Array<any>).map(GetStorefrontRequirementResponseDataRequirementsToJSON)),
	};
}
