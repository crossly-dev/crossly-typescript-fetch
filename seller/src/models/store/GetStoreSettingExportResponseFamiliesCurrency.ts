import { exists, mapValues } from '../../runtime.ts';
export interface GetStoreSettingExportResponseFamiliesCurrency {
  body?: { [key: string]: any; } | null;
  shared?: boolean | null;
}

export function GetStoreSettingExportResponseFamiliesCurrencyFromJSON(json: any): GetStoreSettingExportResponseFamiliesCurrency {
  return GetStoreSettingExportResponseFamiliesCurrencyFromJSONTyped(json, false);
}

export function GetStoreSettingExportResponseFamiliesCurrencyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStoreSettingExportResponseFamiliesCurrency {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'body': !exists(json, 'body') ? undefined : json['body'],
    'shared': !exists(json, 'shared') ? undefined : json['shared'],
  };
}

export function GetStoreSettingExportResponseFamiliesCurrencyToJSON(value?: GetStoreSettingExportResponseFamiliesCurrency | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'body': value.body,
    'shared': value.shared,
  };
}

