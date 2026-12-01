import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderLabelPrintResponse {
  mode: string;
  jobId?: string;
  delivered?: boolean;
  shipmentId?: string | null;
  pdfUrl?: string;
  url?: string;
  reason?: string;
  message?: string;
  printedAt?: string;
}

export function CreateOrderLabelPrintResponseFromJSON(json: any): CreateOrderLabelPrintResponse {
  return CreateOrderLabelPrintResponseFromJSONTyped(json, false);
}

export function CreateOrderLabelPrintResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderLabelPrintResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'mode': json['mode'],
    'jobId': !exists(json, 'jobId') ? undefined : json['jobId'],
    'delivered': !exists(json, 'delivered') ? undefined : json['delivered'],
    'shipmentId': !exists(json, 'shipmentId') ? undefined : json['shipmentId'],
    'pdfUrl': !exists(json, 'pdfUrl') ? undefined : json['pdfUrl'],
    'url': !exists(json, 'url') ? undefined : json['url'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'message': !exists(json, 'message') ? undefined : json['message'],
    'printedAt': !exists(json, 'printedAt') ? undefined : json['printedAt'],
  };
}

export function CreateOrderLabelPrintResponseToJSON(value?: CreateOrderLabelPrintResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'mode': value.mode,
    'jobId': value.jobId,
    'delivered': value.delivered,
    'shipmentId': value.shipmentId,
    'pdfUrl': value.pdfUrl,
    'url': value.url,
    'reason': value.reason,
    'message': value.message,
    'printedAt': value.printedAt,
  };
}

