import { exists, mapValues } from '../../runtime.ts';
export interface CreatePassportPrintResponseData {
  mode: string;
  jobId?: string;
  agentId?: string | null;
  template: CreatePassportPrintResponseDataTemplateEnum;
  delivered?: boolean;
  pdfUrl?: string;
  url?: string;
  reason?: CreatePassportPrintResponseDataReasonEnum;
  message?: string | null;
  installUrl?: string;
}

export enum CreatePassportPrintResponseDataTemplateEnum {
  Sticker2in = 'sticker-2in',
  Sticker1in = 'sticker-1in',
  Label4x6 = 'label-4x6',
  HangTag = 'hang-tag',
  SheetLetter = 'sheet-letter',
  SheetA4 = 'sheet-a4',
  TransferCard = 'transfer-card'
}/**
*/
export enum CreatePassportPrintResponseDataReasonEnum {
  Media = 'media',
  NoAgent = 'no_agent',
  Offline = 'offline',
  NotCapable = 'not_capable',
  PdfRequested = 'pdf_requested'
}

export function CreatePassportPrintResponseDataFromJSON(json: any): CreatePassportPrintResponseData {
  return CreatePassportPrintResponseDataFromJSONTyped(json, false);
}

export function CreatePassportPrintResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePassportPrintResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'mode': json['mode'],
    'jobId': !exists(json, 'jobId') ? undefined : json['jobId'],
    'agentId': !exists(json, 'agentId') ? undefined : json['agentId'],
    'template': json['template'],
    'delivered': !exists(json, 'delivered') ? undefined : json['delivered'],
    'pdfUrl': !exists(json, 'pdfUrl') ? undefined : json['pdfUrl'],
    'url': !exists(json, 'url') ? undefined : json['url'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'message': !exists(json, 'message') ? undefined : json['message'],
    'installUrl': !exists(json, 'installUrl') ? undefined : json['installUrl'],
  };
}

export function CreatePassportPrintResponseDataToJSON(value?: CreatePassportPrintResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'mode': value.mode,
    'jobId': value.jobId,
    'agentId': value.agentId,
    'template': value.template,
    'delivered': value.delivered,
    'pdfUrl': value.pdfUrl,
    'url': value.url,
    'reason': value.reason,
    'message': value.message,
    'installUrl': value.installUrl,
  };
}

