import { exists } from '../../runtime.ts';
import { GetAiKeyResolutionResponseFeaturesFallback, GetAiKeyResolutionResponseFeaturesFallbackFromJSON, GetAiKeyResolutionResponseFeaturesFallbackToJSON } from './GetAiKeyResolutionResponseFeaturesFallback.ts';
export interface GetAiKeyResolutionResponseFeatures {
	/** An AI action id or 'image-generate'. */
	scope: string;
	label: string;
	group: GetAiKeyResolutionResponseFeaturesGroupEnum;
	capability: GetAiKeyResolutionResponseFeaturesCapabilityEnum;
	enabled: boolean;
	source: GetAiKeyResolutionResponseFeaturesSourceEnum;
	/** The key that would run it (store or personal); null for Crossly, off, none. */
	keyId?: string | null;
	provider?: string | null;
	model?: string | null;
	fallback?: GetAiKeyResolutionResponseFeaturesFallback | null;
	/** Calls in the last `windowDays` days, whichever key (or Crossly) ran them. */
	calls30d: number;
	/** One line when nothing can run it. */
	problem?: string | null;
}
export enum GetAiKeyResolutionResponseFeaturesGroupEnum {
	Listing = 'listing',
	Photo = 'photo',
	Magic = 'magic',
	Support = 'support',
	Workflows = 'workflows',
	Images = 'images',
	Creator = 'creator',
	Marketing = 'marketing'
}/**
*/
export enum GetAiKeyResolutionResponseFeaturesCapabilityEnum {
	Text = 'text',
	Vision = 'vision',
	Image = 'image'
}/**
*/
export enum GetAiKeyResolutionResponseFeaturesSourceEnum {
	Off = 'off',
	Crossly = 'crossly',
	None = 'none',
	Store = 'store',
	Personal = 'personal'
}
export function GetAiKeyResolutionResponseFeaturesFromJSON(json: any): GetAiKeyResolutionResponseFeatures {
	return GetAiKeyResolutionResponseFeaturesFromJSONTyped(json, false);
}
export function GetAiKeyResolutionResponseFeaturesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAiKeyResolutionResponseFeatures {
	if (json == null) return json;
	return {
		'scope': json['scope'],
		'label': json['label'],
		'group': json['group'],
		'capability': json['capability'],
		'enabled': json['enabled'],
		'source': json['source'],
		'keyId': json['keyId'] ?? undefined,
		'provider': json['provider'] ?? undefined,
		'model': json['model'] ?? undefined,
		'fallback': !exists(json, 'fallback') ? undefined : GetAiKeyResolutionResponseFeaturesFallbackFromJSON(json['fallback']),
		'calls30d': json['calls30d'],
		'problem': json['problem'] ?? undefined,
	};
}
export function GetAiKeyResolutionResponseFeaturesToJSON(value?: GetAiKeyResolutionResponseFeatures | null): any {
	if (value == null) return value;
	return {
		'scope': value.scope,
		'label': value.label,
		'group': value.group,
		'capability': value.capability,
		'enabled': value.enabled,
		'source': value.source,
		'keyId': value.keyId,
		'provider': value.provider,
		'model': value.model,
		'fallback': GetAiKeyResolutionResponseFeaturesFallbackToJSON(value.fallback),
		'calls30d': value.calls30d,
		'problem': value.problem,
	};
}
