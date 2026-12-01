import { exists, mapValues } from '../../runtime.ts';
export interface CreateFundingInvoiceFileRequest {
  fileName: string;
  contentType: string;
  contentLength: number;
}

export function CreateFundingInvoiceFileRequestFromJSON(json: any): CreateFundingInvoiceFileRequest {
  return CreateFundingInvoiceFileRequestFromJSONTyped(json, false);
}

export function CreateFundingInvoiceFileRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingInvoiceFileRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'fileName': json['fileName'],
    'contentType': json['contentType'],
    'contentLength': json['contentLength'],
  };
}

export function CreateFundingInvoiceFileRequestToJSON(value?: CreateFundingInvoiceFileRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'fileName': value.fileName,
    'contentType': value.contentType,
    'contentLength': value.contentLength,
  };
}

