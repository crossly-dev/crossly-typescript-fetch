/** Crossly first: the key that takes over when the plan's allowance is used up (null when none can). */
export interface GetAiKeyResolutionResponseFeaturesFallback {
	source: GetAiKeyResolutionResponseFeaturesFallbackSourceEnum;
	keyId?: string | null;
	provider: string;
}
export enum GetAiKeyResolutionResponseFeaturesFallbackSourceEnum {
	Store = 'store',
	Personal = 'personal'
}
export function GetAiKeyResolutionResponseFeaturesFallbackFromJSON(json: any): GetAiKeyResolutionResponseFeaturesFallback {
	return GetAiKeyResolutionResponseFeaturesFallbackFromJSONTyped(json, false);
}
export function GetAiKeyResolutionResponseFeaturesFallbackFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAiKeyResolutionResponseFeaturesFallback {
	if (json == null) return json;
	return {
		'source': json['source'],
		'keyId': json['keyId'] ?? undefined,
		'provider': json['provider'],
	};
}
export function GetAiKeyResolutionResponseFeaturesFallbackToJSON(value?: GetAiKeyResolutionResponseFeaturesFallback | null): any {
	if (value == null) return value;
	return {
		'source': value.source,
		'keyId': value.keyId,
		'provider': value.provider,
	};
}
