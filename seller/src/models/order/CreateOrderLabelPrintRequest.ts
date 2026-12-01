import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderLabelPrintRequest {
  parcelId?: string;
  size?: CreateOrderLabelPrintRequestSizeEnum;
  agentId?: string;
  printerName?: string;
  copies?: number;
  reprint?: boolean;
}

export enum CreateOrderLabelPrintRequestSizeEnum {
  _4x6 = '4x6',
  Letter = 'letter',
  A4 = 'a4'
}

export function CreateOrderLabelPrintRequestFromJSON(json: any): CreateOrderLabelPrintRequest {
  return CreateOrderLabelPrintRequestFromJSONTyped(json, false);
}

export function CreateOrderLabelPrintRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderLabelPrintRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'parcelId': !exists(json, 'parcelId') ? undefined : json['parcelId'],
    'size': !exists(json, 'size') ? undefined : json['size'],
    'agentId': !exists(json, 'agentId') ? undefined : json['agentId'],
    'printerName': !exists(json, 'printerName') ? undefined : json['printerName'],
    'copies': !exists(json, 'copies') ? undefined : json['copies'],
    'reprint': !exists(json, 'reprint') ? undefined : json['reprint'],
  };
}

export function CreateOrderLabelPrintRequestToJSON(value?: CreateOrderLabelPrintRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'parcelId': value.parcelId,
    'size': value.size,
    'agentId': value.agentId,
    'printerName': value.printerName,
    'copies': value.copies,
    'reprint': value.reprint,
  };
}

