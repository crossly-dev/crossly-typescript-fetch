import { exists, mapValues } from '../../runtime.ts';
import {
  GetListingCsvColumnResponseDataPresets,
  GetListingCsvColumnResponseDataPresetsFromJSON,
  GetListingCsvColumnResponseDataPresetsFromJSONTyped,
  GetListingCsvColumnResponseDataPresetsToJSON,
} from './GetListingCsvColumnResponseDataPresets.ts';

export interface UpdateListingCsvPresetResponseData {
  presets: Array<GetListingCsvColumnResponseDataPresets>;
}

export function UpdateListingCsvPresetResponseDataFromJSON(json: any): UpdateListingCsvPresetResponseData {
  return UpdateListingCsvPresetResponseDataFromJSONTyped(json, false);
}

export function UpdateListingCsvPresetResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateListingCsvPresetResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'presets': ((json['presets'] as Array<any>).map(GetListingCsvColumnResponseDataPresetsFromJSON)),
  };
}

export function UpdateListingCsvPresetResponseDataToJSON(value?: UpdateListingCsvPresetResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'presets': ((value.presets as Array<any>).map(GetListingCsvColumnResponseDataPresetsToJSON)),
  };
}

