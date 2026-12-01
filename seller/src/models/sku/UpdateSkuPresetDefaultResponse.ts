import { exists, mapValues } from '../../runtime.ts';
import {
  ListSkuPresetsItem,
  ListSkuPresetsItemFromJSON,
  ListSkuPresetsItemFromJSONTyped,
  ListSkuPresetsItemToJSON,
} from './ListSkuPresetsItem.ts';
import {
  UpdateSkuPresetDefaultResponseAutoFill,
  UpdateSkuPresetDefaultResponseAutoFillFromJSON,
  UpdateSkuPresetDefaultResponseAutoFillFromJSONTyped,
  UpdateSkuPresetDefaultResponseAutoFillToJSON,
} from './UpdateSkuPresetDefaultResponseAutoFill.ts';

export interface UpdateSkuPresetDefaultResponse {
  presets: Array<ListSkuPresetsItem>;
  defaultPresetId?: string | null;
  autoFill: UpdateSkuPresetDefaultResponseAutoFill;
}

export function UpdateSkuPresetDefaultResponseFromJSON(json: any): UpdateSkuPresetDefaultResponse {
  return UpdateSkuPresetDefaultResponseFromJSONTyped(json, false);
}

export function UpdateSkuPresetDefaultResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSkuPresetDefaultResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'presets': ((json['presets'] as Array<any>).map(ListSkuPresetsItemFromJSON)),
    'defaultPresetId': !exists(json, 'defaultPresetId') ? undefined : json['defaultPresetId'],
    'autoFill': UpdateSkuPresetDefaultResponseAutoFillFromJSON(json['autoFill']),
  };
}

export function UpdateSkuPresetDefaultResponseToJSON(value?: UpdateSkuPresetDefaultResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'presets': ((value.presets as Array<any>).map(ListSkuPresetsItemToJSON)),
    'defaultPresetId': value.defaultPresetId,
    'autoFill': UpdateSkuPresetDefaultResponseAutoFillToJSON(value.autoFill),
  };
}

