import { exists } from '../../runtime.ts';
import { CreateAiKeyResponseKeyGrants, CreateAiKeyResponseKeyGrantsFromJSON, CreateAiKeyResponseKeyGrantsToJSON } from './CreateAiKeyResponseKeyGrants.ts';
import { UpdateAiKeyRequestCustomConfig, UpdateAiKeyRequestCustomConfigFromJSON, UpdateAiKeyRequestCustomConfigToJSON } from './UpdateAiKeyRequestCustomConfig.ts';
export interface CreateAiKeyRequest {
	provider: CreateAiKeyRequestProviderEnum;
	apiKey: string;
	label?: string | null;
	customConfig?: UpdateAiKeyRequestCustomConfig;
	grants?: Array<CreateAiKeyResponseKeyGrants>;
	test?: boolean;
}
export enum CreateAiKeyRequestProviderEnum {
	Custom = 'custom',
	Openai = 'openai',
	Anthropic = 'anthropic',
	Google = 'google',
	Groq = 'groq',
	Openrouter = 'openrouter',
	Xai = 'xai',
	Together = 'together'
}
export function CreateAiKeyRequestFromJSON(json: any): CreateAiKeyRequest {
	return CreateAiKeyRequestFromJSONTyped(json, false);
}
export function CreateAiKeyRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiKeyRequest {
	if (json == null) return json;
	return {
		'provider': json['provider'],
		'apiKey': json['apiKey'],
		'label': json['label'] ?? undefined,
		'customConfig': !exists(json, 'customConfig') ? undefined : UpdateAiKeyRequestCustomConfigFromJSON(json['customConfig']),
		'grants': !exists(json, 'grants') ? undefined : ((json['grants'] as Array<any>).map(CreateAiKeyResponseKeyGrantsFromJSON)),
		'test': json['test'] ?? undefined,
	};
}
export function CreateAiKeyRequestToJSON(value?: CreateAiKeyRequest | null): any {
	if (value == null) return value;
	return {
		'provider': value.provider,
		'apiKey': value.apiKey,
		'label': value.label,
		'customConfig': UpdateAiKeyRequestCustomConfigToJSON(value.customConfig),
		'grants': value.grants === undefined ? undefined : ((value.grants as Array<any>).map(CreateAiKeyResponseKeyGrantsToJSON)),
		'test': value.test,
	};
}
