import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerOrderExportResponseData {
  csv: string;
  filename: string;
  rowCount: number;
}

export function GetBuyerOrderExportResponseDataFromJSON(json: any): GetBuyerOrderExportResponseData {
  return GetBuyerOrderExportResponseDataFromJSONTyped(json, false);
}

export function GetBuyerOrderExportResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerOrderExportResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'csv': json['csv'],
    'filename': json['filename'],
    'rowCount': json['rowCount'],
  };
}

export function GetBuyerOrderExportResponseDataToJSON(value?: GetBuyerOrderExportResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'csv': value.csv,
    'filename': value.filename,
    'rowCount': value.rowCount,
  };
}

