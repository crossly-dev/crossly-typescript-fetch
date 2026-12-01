import { CreateToolboxAssetRequestPayload, CreateToolboxAssetRequestPayloadFromJSON, CreateToolboxAssetRequestPayloadToJSON } from './CreateToolboxAssetRequestPayload.ts';
export interface CreateToolboxAssetRequest {
	kind: CreateToolboxAssetRequestKindEnum;
	name: string;
	payload: CreateToolboxAssetRequestPayload;
	description?: string;
	tags?: Array<string>;
	priceCents?: number;
	notes?: string;
	thumbnailUrl?: string | null;
}
export enum CreateToolboxAssetRequestKindEnum {
	Package = 'package',
	Image = 'image',
	Model = 'model',
	Script = 'script',
	Sound = 'sound',
	Animation = 'animation',
	Plugin = 'plugin'
}
export function CreateToolboxAssetRequestFromJSON(json: any): CreateToolboxAssetRequest {
	return CreateToolboxAssetRequestFromJSONTyped(json, false);
}
export function CreateToolboxAssetRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateToolboxAssetRequest {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'name': json['name'],
		'payload': CreateToolboxAssetRequestPayloadFromJSON(json['payload']),
		'description': json['description'] ?? undefined,
		'tags': json['tags'] ?? undefined,
		'priceCents': json['priceCents'] ?? undefined,
		'notes': json['notes'] ?? undefined,
		'thumbnailUrl': json['thumbnailUrl'] ?? undefined,
	};
}
export function CreateToolboxAssetRequestToJSON(value?: CreateToolboxAssetRequest | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'name': value.name,
		'payload': CreateToolboxAssetRequestPayloadToJSON(value.payload),
		'description': value.description,
		'tags': value.tags,
		'priceCents': value.priceCents,
		'notes': value.notes,
		'thumbnailUrl': value.thumbnailUrl,
	};
}
