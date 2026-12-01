import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateListingCsvPresetResponseData,
  UpdateListingCsvPresetResponseDataFromJSON,
  UpdateListingCsvPresetResponseDataFromJSONTyped,
  UpdateListingCsvPresetResponseDataToJSON,
} from './UpdateListingCsvPresetResponseData.ts';

export interface UpdateListingCsvPresetResponse {
  data: UpdateListingCsvPresetResponseData;
}

export function UpdateListingCsvPresetResponseFromJSON(json: any): UpdateListingCsvPresetResponse {
  return UpdateListingCsvPresetResponseFromJSONTyped(json, false);
}

export function UpdateListingCsvPresetResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateListingCsvPresetResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateListingCsvPresetResponseDataFromJSON(json['data']),
  };
}

export function UpdateListingCsvPresetResponseToJSON(value?: UpdateListingCsvPresetResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateListingCsvPresetResponseDataToJSON(value.data),
  };
}

