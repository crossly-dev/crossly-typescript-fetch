import { exists } from '../../runtime.ts';
import { UpdateAiKeyRequestCustomConfig, UpdateAiKeyRequestCustomConfigFromJSON, UpdateAiKeyRequestCustomConfigToJSON } from './UpdateAiKeyRequestCustomConfig.ts';
export interface CreateAiKeyTestRequest {
	provider: CreateAiKeyTestRequestProviderEnum;
	apiKey: string;
	customConfig?: UpdateAiKeyRequestCustomConfig;
}
export enum CreateAiKeyTestRequestProviderEnum {
	Custom = 'custom',
	Openai = 'openai',
	Anthropic = 'anthropic',
	Google = 'google',
	Groq = 'groq',
	Openrouter = 'openrouter',
	Xai = 'xai',
	Together = 'together'
}
export function CreateAiKeyTestRequestFromJSON(json: any): CreateAiKeyTestRequest {
	return CreateAiKeyTestRequestFromJSONTyped(json, false);
}
export function CreateAiKeyTestRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiKeyTestRequest {
	if (json == null) return json;
	return {
		'provider': json['provider'],
		'apiKey': json['apiKey'],
		'customConfig': !exists(json, 'customConfig') ? undefined : UpdateAiKeyRequestCustomConfigFromJSON(json['customConfig']),
	};
}
export function CreateAiKeyTestRequestToJSON(value?: CreateAiKeyTestRequest | null): any {
	if (value == null) return value;
	return {
		'provider': value.provider,
		'apiKey': value.apiKey,
		'customConfig': UpdateAiKeyRequestCustomConfigToJSON(value.customConfig),
	};
}
