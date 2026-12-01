export interface CreateOfferRuleCopyRequest {
	platforms: Array<string>;
	overwrite?: boolean;
}
export function CreateOfferRuleCopyRequestFromJSON(json: any): CreateOfferRuleCopyRequest {
	return CreateOfferRuleCopyRequestFromJSONTyped(json, false);
}
export function CreateOfferRuleCopyRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOfferRuleCopyRequest {
	if (json == null) return json;
	return {
		'platforms': json['platforms'],
		'overwrite': json['overwrite'] ?? undefined,
	};
}
export function CreateOfferRuleCopyRequestToJSON(value?: CreateOfferRuleCopyRequest | null): any {
	if (value == null) return value;
	return {
		'platforms': value.platforms,
		'overwrite': value.overwrite,
	};
}
