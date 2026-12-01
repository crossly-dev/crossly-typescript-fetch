import { exists, mapValues } from '../../runtime.ts';
export interface UpdateSkuPresetRequest {
  name?: string;
  template?: string;
  isDefault?: boolean;
}

export function UpdateSkuPresetRequestFromJSON(json: any): UpdateSkuPresetRequest {
  return UpdateSkuPresetRequestFromJSONTyped(json, false);
}

export function UpdateSkuPresetRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSkuPresetRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
    'template': !exists(json, 'template') ? undefined : json['template'],
    'isDefault': !exists(json, 'isDefault') ? undefined : json['isDefault'],
  };
}

export function UpdateSkuPresetRequestToJSON(value?: UpdateSkuPresetRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'template': value.template,
    'isDefault': value.isDefault,
  };
}

