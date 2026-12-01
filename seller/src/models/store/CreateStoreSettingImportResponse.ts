import { exists, mapValues } from '../../runtime.ts';
import {
  CreateStoreSettingImportResponseFamilies,
  CreateStoreSettingImportResponseFamiliesFromJSON,
  CreateStoreSettingImportResponseFamiliesFromJSONTyped,
  CreateStoreSettingImportResponseFamiliesToJSON,
} from './CreateStoreSettingImportResponseFamilies.ts';

export interface CreateStoreSettingImportResponse {
  mode: CreateStoreSettingImportResponseModeEnum;
  dryRun: boolean;
  storefrontId: string;
  storeName: string;
  families: Array<CreateStoreSettingImportResponseFamilies>;
}

export enum CreateStoreSettingImportResponseModeEnum {
  Replace = 'replace',
  Merge = 'merge'
}

export function CreateStoreSettingImportResponseFromJSON(json: any): CreateStoreSettingImportResponse {
  return CreateStoreSettingImportResponseFromJSONTyped(json, false);
}

export function CreateStoreSettingImportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStoreSettingImportResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'mode': json['mode'],
    'dryRun': json['dryRun'],
    'storefrontId': json['storefrontId'],
    'storeName': json['storeName'],
    'families': ((json['families'] as Array<any>).map(CreateStoreSettingImportResponseFamiliesFromJSON)),
  };
}

export function CreateStoreSettingImportResponseToJSON(value?: CreateStoreSettingImportResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'mode': value.mode,
    'dryRun': value.dryRun,
    'storefrontId': value.storefrontId,
    'storeName': value.storeName,
    'families': ((value.families as Array<any>).map(CreateStoreSettingImportResponseFamiliesToJSON)),
  };
}

