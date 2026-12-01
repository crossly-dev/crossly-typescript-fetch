export interface GetVaultMarketDigestPreviewResponseLearn {
	slug: string;
	title: string;
	blurb: string;
}
export function GetVaultMarketDigestPreviewResponseLearnFromJSON(json: any): GetVaultMarketDigestPreviewResponseLearn {
	return GetVaultMarketDigestPreviewResponseLearnFromJSONTyped(json, false);
}
export function GetVaultMarketDigestPreviewResponseLearnFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketDigestPreviewResponseLearn {
	if (json == null) return json;
	return {
		'slug': json['slug'],
		'title': json['title'],
		'blurb': json['blurb'],
	};
}
export function GetVaultMarketDigestPreviewResponseLearnToJSON(value?: GetVaultMarketDigestPreviewResponseLearn | null): any {
	if (value == null) return value;
	return {
		'slug': value.slug,
		'title': value.title,
		'blurb': value.blurb,
	};
}
