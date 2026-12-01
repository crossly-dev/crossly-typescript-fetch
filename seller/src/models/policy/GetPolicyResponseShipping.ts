import { exists, mapValues } from '../../runtime.ts';
import {
  GetPolicyResponseShippingPresets,
  GetPolicyResponseShippingPresetsFromJSON,
  GetPolicyResponseShippingPresetsFromJSONTyped,
  GetPolicyResponseShippingPresetsToJSON,
} from './GetPolicyResponseShippingPresets.ts';

export interface GetPolicyResponseShipping {
  defaultPresetId?: string | null;
  presets: Array<GetPolicyResponseShippingPresets>;
}

export function GetPolicyResponseShippingFromJSON(json: any): GetPolicyResponseShipping {
  return GetPolicyResponseShippingFromJSONTyped(json, false);
}

export function GetPolicyResponseShippingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPolicyResponseShipping {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'defaultPresetId': !exists(json, 'defaultPresetId') ? undefined : json['defaultPresetId'],
    'presets': ((json['presets'] as Array<any>).map(GetPolicyResponseShippingPresetsFromJSON)),
  };
}

export function GetPolicyResponseShippingToJSON(value?: GetPolicyResponseShipping | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'defaultPresetId': value.defaultPresetId,
    'presets': ((value.presets as Array<any>).map(GetPolicyResponseShippingPresetsToJSON)),
  };
}

