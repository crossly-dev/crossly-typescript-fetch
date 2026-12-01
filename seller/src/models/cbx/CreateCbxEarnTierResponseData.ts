export interface CreateCbxEarnTierResponseData {
	slug: string;
	earnRateBps: number;
}
export function CreateCbxEarnTierResponseDataFromJSON(json: any): CreateCbxEarnTierResponseData {
	return CreateCbxEarnTierResponseDataFromJSONTyped(json, false);
}
export function CreateCbxEarnTierResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxEarnTierResponseData {
	if (json == null) return json;
	return {
		'slug': json['slug'],
		'earnRateBps': json['earnRateBps'],
	};
}
export function CreateCbxEarnTierResponseDataToJSON(value?: CreateCbxEarnTierResponseData | null): any {
	if (value == null) return value;
	return {
		'slug': value.slug,
		'earnRateBps': value.earnRateBps,
	};
}
