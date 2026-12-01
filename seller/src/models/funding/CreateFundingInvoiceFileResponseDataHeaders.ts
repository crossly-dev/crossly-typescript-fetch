import { exists, mapValues } from '../../runtime.ts';
export interface CreateFundingInvoiceFileResponseDataHeaders {
  contentType: CreateFundingInvoiceFileResponseDataHeadersContentTypeEnum;
}

export enum CreateFundingInvoiceFileResponseDataHeadersContentTypeEnum {
  ApplicationPdf = 'application/pdf',
  ImageJpeg = 'image/jpeg',
  ImagePng = 'image/png',
  ImageWebp = 'image/webp',
  ImageHeic = 'image/heic',
  ImageHeif = 'image/heif'
}

export function CreateFundingInvoiceFileResponseDataHeadersFromJSON(json: any): CreateFundingInvoiceFileResponseDataHeaders {
  return CreateFundingInvoiceFileResponseDataHeadersFromJSONTyped(json, false);
}

export function CreateFundingInvoiceFileResponseDataHeadersFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingInvoiceFileResponseDataHeaders {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'contentType': json['Content-Type'],
  };
}

export function CreateFundingInvoiceFileResponseDataHeadersToJSON(value?: CreateFundingInvoiceFileResponseDataHeaders | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'Content-Type': value.contentType,
  };
}

