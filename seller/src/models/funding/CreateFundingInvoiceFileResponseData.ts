import { exists, mapValues } from '../../runtime.ts';
import {
  CreateFundingInvoiceFileResponseDataFile,
  CreateFundingInvoiceFileResponseDataFileFromJSON,
  CreateFundingInvoiceFileResponseDataFileFromJSONTyped,
  CreateFundingInvoiceFileResponseDataFileToJSON,
} from './CreateFundingInvoiceFileResponseDataFile.ts';
import {
  CreateFundingInvoiceFileResponseDataHeaders,
  CreateFundingInvoiceFileResponseDataHeadersFromJSON,
  CreateFundingInvoiceFileResponseDataHeadersFromJSONTyped,
  CreateFundingInvoiceFileResponseDataHeadersToJSON,
} from './CreateFundingInvoiceFileResponseDataHeaders.ts';

export interface CreateFundingInvoiceFileResponseData {
  file: CreateFundingInvoiceFileResponseDataFile;
  uploadUrl: string;
  method: string;
  headers: CreateFundingInvoiceFileResponseDataHeaders;
  maxBytes: number;
}

export function CreateFundingInvoiceFileResponseDataFromJSON(json: any): CreateFundingInvoiceFileResponseData {
  return CreateFundingInvoiceFileResponseDataFromJSONTyped(json, false);
}

export function CreateFundingInvoiceFileResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingInvoiceFileResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'file': CreateFundingInvoiceFileResponseDataFileFromJSON(json['file']),
    'uploadUrl': json['uploadUrl'],
    'method': json['method'],
    'headers': CreateFundingInvoiceFileResponseDataHeadersFromJSON(json['headers']),
    'maxBytes': json['maxBytes'],
  };
}

export function CreateFundingInvoiceFileResponseDataToJSON(value?: CreateFundingInvoiceFileResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'file': CreateFundingInvoiceFileResponseDataFileToJSON(value.file),
    'uploadUrl': value.uploadUrl,
    'method': value.method,
    'headers': CreateFundingInvoiceFileResponseDataHeadersToJSON(value.headers),
    'maxBytes': value.maxBytes,
  };
}

