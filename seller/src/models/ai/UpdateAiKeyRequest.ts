import { exists } from '../../runtime.ts';
import { UpdateAiKeyRequestCustomConfig, UpdateAiKeyRequestCustomConfigFromJSON, UpdateAiKeyRequestCustomConfigToJSON } from './UpdateAiKeyRequestCustomConfig.ts';
export interface UpdateAiKeyRequest {
	apiKey: string;
	provider?: UpdateAiKeyRequestProviderEnum;
	customConfig?: UpdateAiKeyRequestCustomConfig;
}
export enum UpdateAiKeyRequestProviderEnum {
	Custom = 'custom',
	Openai = 'openai',
	Anthropic = 'anthropic',
	Google = 'google',
	Groq = 'groq',
	Openrouter = 'openrouter',
	Xai = 'xai',
	Together = 'together'
}
export function UpdateAiKeyRequestFromJSON(json: any): UpdateAiKeyRequest {
	return UpdateAiKeyRequestFromJSONTyped(json, false);
}
export function UpdateAiKeyRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateAiKeyRequest {
	if (json == null) return json;
	return {
		'apiKey': json['apiKey'],
		'provider': json['provider'] ?? undefined,
		'customConfig': !exists(json, 'customConfig') ? undefined : UpdateAiKeyRequestCustomConfigFromJSON(json['customConfig']),
	};
}
export function UpdateAiKeyRequestToJSON(value?: UpdateAiKeyRequest | null): any {
	if (value == null) return value;
	return {
		'apiKey': value.apiKey,
		'provider': value.provider,
		'customConfig': UpdateAiKeyRequestCustomConfigToJSON(value.customConfig),
	};
}
