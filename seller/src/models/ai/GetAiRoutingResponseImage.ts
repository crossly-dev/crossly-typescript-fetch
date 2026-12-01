import { GetAiRoutingResponseImageSupportedProvidersItem, GetAiRoutingResponseImageSupportedProvidersItemFromJSON, GetAiRoutingResponseImageSupportedProvidersItemToJSON } from './GetAiRoutingResponseImageSupportedProvidersItem.ts';
export interface GetAiRoutingResponseImage {
	/** The explicit choice (grant or pin); null = automatic. */
	provider?: GetAiRoutingResponseImageProviderEnum;
	model?: string | null;
	resolvedProvider?: GetAiRoutingResponseImageResolvedProviderEnum;
	resolvedModel?: string | null;
	supportedProviders: Array<GetAiRoutingResponseImageSupportedProvidersItem>;
	error?: string | null;
}
export enum GetAiRoutingResponseImageProviderEnum {
	Openai = 'openai',
	Google = 'google',
	Xai = 'xai',
	Together = 'together'
}/**
*/
export enum GetAiRoutingResponseImageResolvedProviderEnum {
	Openai = 'openai',
	Google = 'google',
	Xai = 'xai',
	Together = 'together'
}
export function GetAiRoutingResponseImageFromJSON(json: any): GetAiRoutingResponseImage {
	return GetAiRoutingResponseImageFromJSONTyped(json, false);
}
export function GetAiRoutingResponseImageFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAiRoutingResponseImage {
	if (json == null) return json;
	return {
		'provider': json['provider'] ?? undefined,
		'model': json['model'] ?? undefined,
		'resolvedProvider': json['resolvedProvider'] ?? undefined,
		'resolvedModel': json['resolvedModel'] ?? undefined,
		'supportedProviders': ((json['supportedProviders'] as Array<any>).map(GetAiRoutingResponseImageSupportedProvidersItemFromJSON)),
		'error': json['error'] ?? undefined,
	};
}
export function GetAiRoutingResponseImageToJSON(value?: GetAiRoutingResponseImage | null): any {
	if (value == null) return value;
	return {
		'provider': value.provider,
		'model': value.model,
		'resolvedProvider': value.resolvedProvider,
		'resolvedModel': value.resolvedModel,
		'supportedProviders': ((value.supportedProviders as Array<any>).map(GetAiRoutingResponseImageSupportedProvidersItemToJSON)),
		'error': value.error,
	};
}
