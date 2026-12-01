import { GetAiProviderResponseProviders, GetAiProviderResponseProvidersFromJSON, GetAiProviderResponseProvidersToJSON } from './GetAiProviderResponseProviders.ts';
export interface GetAiProviderResponse {
	providers: Array<GetAiProviderResponseProviders>;
}
export function GetAiProviderResponseFromJSON(json: any): GetAiProviderResponse {
	return GetAiProviderResponseFromJSONTyped(json, false);
}
export function GetAiProviderResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAiProviderResponse {
	if (json == null) return json;
	return {
		'providers': ((json['providers'] as Array<any>).map(GetAiProviderResponseProvidersFromJSON)),
	};
}
export function GetAiProviderResponseToJSON(value?: GetAiProviderResponse | null): any {
	if (value == null) return value;
	return {
		'providers': ((value.providers as Array<any>).map(GetAiProviderResponseProvidersToJSON)),
	};
}
