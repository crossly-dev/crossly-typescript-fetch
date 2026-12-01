import { exists, mapValues } from '../../runtime.ts';
import {
  CreateSkuPresetPreviewRequestFields,
  CreateSkuPresetPreviewRequestFieldsFromJSON,
  CreateSkuPresetPreviewRequestFieldsFromJSONTyped,
  CreateSkuPresetPreviewRequestFieldsToJSON,
} from './CreateSkuPresetPreviewRequestFields.ts';

export interface CreateSkuPresetPreviewRequest {
  /**
   * A saved preset of the store to generate from…
   */
  presetId?: string;
  /**
   * …or an unsaved template (the builder's live preview).
   */
  template?: string;
  fields?: CreateSkuPresetPreviewRequestFields;
}

export function CreateSkuPresetPreviewRequestFromJSON(json: any): CreateSkuPresetPreviewRequest {
  return CreateSkuPresetPreviewRequestFromJSONTyped(json, false);
}

export function CreateSkuPresetPreviewRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSkuPresetPreviewRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'presetId': !exists(json, 'presetId') ? undefined : json['presetId'],
    'template': !exists(json, 'template') ? undefined : json['template'],
    'fields': !exists(json, 'fields') ? undefined : CreateSkuPresetPreviewRequestFieldsFromJSON(json['fields']),
  };
}

export function CreateSkuPresetPreviewRequestToJSON(value?: CreateSkuPresetPreviewRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'presetId': value.presetId,
    'template': value.template,
    'fields': CreateSkuPresetPreviewRequestFieldsToJSON(value.fields),
  };
}

