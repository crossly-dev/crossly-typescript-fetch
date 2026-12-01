import { exists, mapValues } from '../../runtime.ts';
/**
 * The template new listings in this store auto-fill from right now, and where it comes from.
 */
export interface UpdateSkuPresetDefaultResponseAutoFill {
  template?: string | null;
  source: UpdateSkuPresetDefaultResponseAutoFillSourceEnum;
}

export enum UpdateSkuPresetDefaultResponseAutoFillSourceEnum {
  Legacy = 'legacy',
  None = 'none',
  Preset = 'preset'
}

export function UpdateSkuPresetDefaultResponseAutoFillFromJSON(json: any): UpdateSkuPresetDefaultResponseAutoFill {
  return UpdateSkuPresetDefaultResponseAutoFillFromJSONTyped(json, false);
}

export function UpdateSkuPresetDefaultResponseAutoFillFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSkuPresetDefaultResponseAutoFill {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'template': !exists(json, 'template') ? undefined : json['template'],
    'source': json['source'],
  };
}

export function UpdateSkuPresetDefaultResponseAutoFillToJSON(value?: UpdateSkuPresetDefaultResponseAutoFill | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'template': value.template,
    'source': value.source,
  };
}

