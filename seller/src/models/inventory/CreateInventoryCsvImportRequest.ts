import { exists, mapValues } from '../../runtime.ts';
export interface CreateInventoryCsvImportRequest {
  csv: string;
  dryRun?: boolean;
}

export function CreateInventoryCsvImportRequestFromJSON(json: any): CreateInventoryCsvImportRequest {
  return CreateInventoryCsvImportRequestFromJSONTyped(json, false);
}

export function CreateInventoryCsvImportRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryCsvImportRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'csv': json['csv'],
    'dryRun': !exists(json, 'dryRun') ? undefined : json['dryRun'],
  };
}

export function CreateInventoryCsvImportRequestToJSON(value?: CreateInventoryCsvImportRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'csv': value.csv,
    'dryRun': value.dryRun,
  };
}

