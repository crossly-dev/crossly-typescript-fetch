import { exists, mapValues } from '../../runtime.ts';
export interface CreateInventoryLabelPrintResponseData {
  mode: string;
  jobId?: string;
  agentId?: string | null;
  template: CreateInventoryLabelPrintResponseDataTemplateEnum;
  count: number;
  delivered?: boolean;
  pdfUrl?: string;
  url?: string;
  reason?: CreateInventoryLabelPrintResponseDataReasonEnum;
  message?: string | null;
}

export enum CreateInventoryLabelPrintResponseDataTemplateEnum {
  SkuQr2x1 = 'sku_qr_2x1',
  SkuBarcode2x1 = 'sku_barcode_2x1',
  Bin4x6 = 'bin_4x6',
  Avery5160 = 'avery_5160'
}/**
*/
export enum CreateInventoryLabelPrintResponseDataReasonEnum {
  Media = 'media',
  NoAgent = 'no_agent',
  Offline = 'offline',
  NotCapable = 'not_capable',
  PdfRequested = 'pdf_requested'
}

export function CreateInventoryLabelPrintResponseDataFromJSON(json: any): CreateInventoryLabelPrintResponseData {
  return CreateInventoryLabelPrintResponseDataFromJSONTyped(json, false);
}

export function CreateInventoryLabelPrintResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryLabelPrintResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'mode': json['mode'],
    'jobId': !exists(json, 'jobId') ? undefined : json['jobId'],
    'agentId': !exists(json, 'agentId') ? undefined : json['agentId'],
    'template': json['template'],
    'count': json['count'],
    'delivered': !exists(json, 'delivered') ? undefined : json['delivered'],
    'pdfUrl': !exists(json, 'pdfUrl') ? undefined : json['pdfUrl'],
    'url': !exists(json, 'url') ? undefined : json['url'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'message': !exists(json, 'message') ? undefined : json['message'],
  };
}

export function CreateInventoryLabelPrintResponseDataToJSON(value?: CreateInventoryLabelPrintResponseData | null): any {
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
    'count': value.count,
    'delivered': value.delivered,
    'pdfUrl': value.pdfUrl,
    'url': value.url,
    'reason': value.reason,
    'message': value.message,
  };
}

