import { exists } from '../../runtime.ts';
import { CreateAiKeyResponseKeyGrants, CreateAiKeyResponseKeyGrantsFromJSON, CreateAiKeyResponseKeyGrantsToJSON } from './CreateAiKeyResponseKeyGrants.ts';
import { UpdateAiKeyRequestCustomConfig, UpdateAiKeyRequestCustomConfigFromJSON, UpdateAiKeyRequestCustomConfigToJSON } from './UpdateAiKeyRequestCustomConfig.ts';
export interface UpdateAiKeyByIdRequest {
	apiKey?: string;
	label?: string | null;
	customConfig?: UpdateAiKeyRequestCustomConfig;
	grants?: Array<CreateAiKeyResponseKeyGrants>;
}
export function UpdateAiKeyByIdRequestFromJSON(json: any): UpdateAiKeyByIdRequest {
	return UpdateAiKeyByIdRequestFromJSONTyped(json, false);
}
export function UpdateAiKeyByIdRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateAiKeyByIdRequest {
	if (json == null) return json;
	return {
		'apiKey': json['apiKey'] ?? undefined,
		'label': json['label'] ?? undefined,
		'customConfig': !exists(json, 'customConfig') ? undefined : UpdateAiKeyRequestCustomConfigFromJSON(json['customConfig']),
		'grants': !exists(json, 'grants') ? undefined : ((json['grants'] as Array<any>).map(CreateAiKeyResponseKeyGrantsFromJSON)),
	};
}
export function UpdateAiKeyByIdRequestToJSON(value?: UpdateAiKeyByIdRequest | null): any {
	if (value == null) return value;
	return {
		'apiKey': value.apiKey,
		'label': value.label,
		'customConfig': UpdateAiKeyRequestCustomConfigToJSON(value.customConfig),
		'grants': value.grants === undefined ? undefined : ((value.grants as Array<any>).map(CreateAiKeyResponseKeyGrantsToJSON)),
	};
}
