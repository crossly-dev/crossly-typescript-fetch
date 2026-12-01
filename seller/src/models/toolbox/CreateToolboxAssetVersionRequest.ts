import { CreateToolboxAssetRequestPayload, CreateToolboxAssetRequestPayloadFromJSON, CreateToolboxAssetRequestPayloadToJSON } from './CreateToolboxAssetRequestPayload.ts';
export interface CreateToolboxAssetVersionRequest {
	payload: CreateToolboxAssetRequestPayload;
	notes?: string;
}
export function CreateToolboxAssetVersionRequestFromJSON(json: any): CreateToolboxAssetVersionRequest {
	return CreateToolboxAssetVersionRequestFromJSONTyped(json, false);
}
export function CreateToolboxAssetVersionRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateToolboxAssetVersionRequest {
	if (json == null) return json;
	return {
		'payload': CreateToolboxAssetRequestPayloadFromJSON(json['payload']),
		'notes': json['notes'] ?? undefined,
	};
}
export function CreateToolboxAssetVersionRequestToJSON(value?: CreateToolboxAssetVersionRequest | null): any {
	if (value == null) return value;
	return {
		'payload': CreateToolboxAssetRequestPayloadToJSON(value.payload),
		'notes': value.notes,
	};
}
