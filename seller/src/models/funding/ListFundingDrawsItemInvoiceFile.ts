import { exists, mapValues } from '../../runtime.ts';
export interface ListFundingDrawsItemInvoiceFile {
  id: string;
  fileName: string;
  contentType: string;
  sizeBytes: number;
}

export function ListFundingDrawsItemInvoiceFileFromJSON(json: any): ListFundingDrawsItemInvoiceFile {
  return ListFundingDrawsItemInvoiceFileFromJSONTyped(json, false);
}

export function ListFundingDrawsItemInvoiceFileFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListFundingDrawsItemInvoiceFile {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'fileName': json['fileName'],
    'contentType': json['contentType'],
    'sizeBytes': json['sizeBytes'],
  };
}

export function ListFundingDrawsItemInvoiceFileToJSON(value?: ListFundingDrawsItemInvoiceFile | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'fileName': value.fileName,
    'contentType': value.contentType,
    'sizeBytes': value.sizeBytes,
  };
}

