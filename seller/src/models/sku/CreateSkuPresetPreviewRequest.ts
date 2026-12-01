import { exists } from '../../runtime.ts';
import { CreateSkuPresetPreviewRequestFields, CreateSkuPresetPreviewRequestFieldsFromJSON, CreateSkuPresetPreviewRequestFieldsToJSON } from './CreateSkuPresetPreviewRequestFields.ts';
export interface CreateSkuPresetPreviewRequest {
	/** A saved preset of the store to generate from… */
	presetId?: string;
	/** …or an unsaved template (the builder's live preview). */
	template?: string;
	fields?: CreateSkuPresetPreviewRequestFields;
}
export function CreateSkuPresetPreviewRequestFromJSON(json: any): CreateSkuPresetPreviewRequest {
	return CreateSkuPresetPreviewRequestFromJSONTyped(json, false);
}
export function CreateSkuPresetPreviewRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSkuPresetPreviewRequest {
	if (json == null) return json;
	return {
		'presetId': json['presetId'] ?? undefined,
		'template': json['template'] ?? undefined,
		'fields': !exists(json, 'fields') ? undefined : CreateSkuPresetPreviewRequestFieldsFromJSON(json['fields']),
	};
}
export function CreateSkuPresetPreviewRequestToJSON(value?: CreateSkuPresetPreviewRequest | null): any {
	if (value == null) return value;
	return {
		'presetId': value.presetId,
		'template': value.template,
		'fields': CreateSkuPresetPreviewRequestFieldsToJSON(value.fields),
	};
}
