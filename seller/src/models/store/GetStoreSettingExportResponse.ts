import { exists, mapValues } from '../../runtime.ts';
import {
  GetStoreSettingExportResponseFamilies,
  GetStoreSettingExportResponseFamiliesFromJSON,
  GetStoreSettingExportResponseFamiliesFromJSONTyped,
  GetStoreSettingExportResponseFamiliesToJSON,
} from './GetStoreSettingExportResponseFamilies.ts';
import {
  NameObject,
  NameObjectFromJSON,
  NameObjectFromJSONTyped,
  NameObjectToJSON,
} from '../common/NameObject.ts';

export interface GetStoreSettingExportResponse {
  format: string;
  version: number;
  /**
   * ISO time the file was made.
   */
  exportedAt: string;
  store: NameObject;
  families: GetStoreSettingExportResponseFamilies;
}

export function GetStoreSettingExportResponseFromJSON(json: any): GetStoreSettingExportResponse {
  return GetStoreSettingExportResponseFromJSONTyped(json, false);
}

export function GetStoreSettingExportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStoreSettingExportResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'format': json['format'],
    'version': json['version'],
    'exportedAt': json['exportedAt'],
    'store': NameObjectFromJSON(json['store']),
    'families': GetStoreSettingExportResponseFamiliesFromJSON(json['families']),
  };
}

export function GetStoreSettingExportResponseToJSON(value?: GetStoreSettingExportResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'format': value.format,
    'version': value.version,
    'exportedAt': value.exportedAt,
    'store': NameObjectToJSON(value.store),
    'families': GetStoreSettingExportResponseFamiliesToJSON(value.families),
  };
}

