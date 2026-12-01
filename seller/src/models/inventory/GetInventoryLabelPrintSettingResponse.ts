import { exists, mapValues } from '../../runtime.ts';
import {
  GetInventoryLabelPrintSettingResponseData,
  GetInventoryLabelPrintSettingResponseDataFromJSON,
  GetInventoryLabelPrintSettingResponseDataFromJSONTyped,
  GetInventoryLabelPrintSettingResponseDataToJSON,
} from './GetInventoryLabelPrintSettingResponseData.ts';

export interface GetInventoryLabelPrintSettingResponse {
  data: GetInventoryLabelPrintSettingResponseData;
}

export function GetInventoryLabelPrintSettingResponseFromJSON(json: any): GetInventoryLabelPrintSettingResponse {
  return GetInventoryLabelPrintSettingResponseFromJSONTyped(json, false);
}

export function GetInventoryLabelPrintSettingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventoryLabelPrintSettingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetInventoryLabelPrintSettingResponseDataFromJSON(json['data']),
  };
}

export function GetInventoryLabelPrintSettingResponseToJSON(value?: GetInventoryLabelPrintSettingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetInventoryLabelPrintSettingResponseDataToJSON(value.data),
  };
}

