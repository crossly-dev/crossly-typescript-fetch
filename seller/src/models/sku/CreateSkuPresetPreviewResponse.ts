import { exists, mapValues } from '../../runtime.ts';
export interface CreateSkuPresetPreviewResponse {
  sku?: string | null;
  template: string;
  presetId?: string | null;
  sample: boolean;
}

export function CreateSkuPresetPreviewResponseFromJSON(json: any): CreateSkuPresetPreviewResponse {
  return CreateSkuPresetPreviewResponseFromJSONTyped(json, false);
}

export function CreateSkuPresetPreviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSkuPresetPreviewResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sku': !exists(json, 'sku') ? undefined : json['sku'],
    'template': json['template'],
    'presetId': !exists(json, 'presetId') ? undefined : json['presetId'],
    'sample': json['sample'],
  };
}

export function CreateSkuPresetPreviewResponseToJSON(value?: CreateSkuPresetPreviewResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sku': value.sku,
    'template': value.template,
    'presetId': value.presetId,
    'sample': value.sample,
  };
}

