import { exists, mapValues } from '../../runtime.ts';
import {
  GetInventoryLabelPrintSettingResponseDataDefaults,
  GetInventoryLabelPrintSettingResponseDataDefaultsFromJSON,
  GetInventoryLabelPrintSettingResponseDataDefaultsFromJSONTyped,
  GetInventoryLabelPrintSettingResponseDataDefaultsToJSON,
} from './GetInventoryLabelPrintSettingResponseDataDefaults.ts';
import {
  GetInventoryLabelPrintSettingResponseDataTemplates,
  GetInventoryLabelPrintSettingResponseDataTemplatesFromJSON,
  GetInventoryLabelPrintSettingResponseDataTemplatesFromJSONTyped,
  GetInventoryLabelPrintSettingResponseDataTemplatesToJSON,
} from './GetInventoryLabelPrintSettingResponseDataTemplates.ts';

export interface GetInventoryLabelPrintSettingResponseData {
  defaults: GetInventoryLabelPrintSettingResponseDataDefaults;
  /**
   * Every template, for the pickers.
   */
  templates: Array<GetInventoryLabelPrintSettingResponseDataTemplates>;
}

export function GetInventoryLabelPrintSettingResponseDataFromJSON(json: any): GetInventoryLabelPrintSettingResponseData {
  return GetInventoryLabelPrintSettingResponseDataFromJSONTyped(json, false);
}

export function GetInventoryLabelPrintSettingResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventoryLabelPrintSettingResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'defaults': GetInventoryLabelPrintSettingResponseDataDefaultsFromJSON(json['defaults']),
    'templates': ((json['templates'] as Array<any>).map(GetInventoryLabelPrintSettingResponseDataTemplatesFromJSON)),
  };
}

export function GetInventoryLabelPrintSettingResponseDataToJSON(value?: GetInventoryLabelPrintSettingResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'defaults': GetInventoryLabelPrintSettingResponseDataDefaultsToJSON(value.defaults),
    'templates': ((value.templates as Array<any>).map(GetInventoryLabelPrintSettingResponseDataTemplatesToJSON)),
  };
}

