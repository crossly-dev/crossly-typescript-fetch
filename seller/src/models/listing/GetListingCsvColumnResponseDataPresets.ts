import { exists, mapValues } from '../../runtime.ts';
export interface GetListingCsvColumnResponseDataPresets {
  id: string;
  name: string;
  columns: Array<{ [key: string]: any; }>;
}

export function GetListingCsvColumnResponseDataPresetsFromJSON(json: any): GetListingCsvColumnResponseDataPresets {
  return GetListingCsvColumnResponseDataPresetsFromJSONTyped(json, false);
}

export function GetListingCsvColumnResponseDataPresetsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetListingCsvColumnResponseDataPresets {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'columns': json['columns'],
  };
}

export function GetListingCsvColumnResponseDataPresetsToJSON(value?: GetListingCsvColumnResponseDataPresets | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'columns': value.columns,
  };
}

