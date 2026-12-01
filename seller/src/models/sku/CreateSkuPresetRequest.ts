import { exists, mapValues } from '../../runtime.ts';
export interface CreateSkuPresetRequest {
  name: string;
  template: string;
  /**
   * Make it the store's default (auto-fills new listings).
   */
  isDefault?: boolean;
}

export function CreateSkuPresetRequestFromJSON(json: any): CreateSkuPresetRequest {
  return CreateSkuPresetRequestFromJSONTyped(json, false);
}

export function CreateSkuPresetRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSkuPresetRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'template': json['template'],
    'isDefault': !exists(json, 'isDefault') ? undefined : json['isDefault'],
  };
}

export function CreateSkuPresetRequestToJSON(value?: CreateSkuPresetRequest | null): any {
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

