import { exists, mapValues } from '../../runtime.ts';
export interface CreatePassportPrintRequest {
  passportIds: Array<string>;
  template: string;
  agentId?: string;
  printerName?: string;
  copies?: number;
  pdfOnly?: boolean;
}

export function CreatePassportPrintRequestFromJSON(json: any): CreatePassportPrintRequest {
  return CreatePassportPrintRequestFromJSONTyped(json, false);
}

export function CreatePassportPrintRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePassportPrintRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'passportIds': json['passportIds'],
    'template': json['template'],
    'agentId': !exists(json, 'agentId') ? undefined : json['agentId'],
    'printerName': !exists(json, 'printerName') ? undefined : json['printerName'],
    'copies': !exists(json, 'copies') ? undefined : json['copies'],
    'pdfOnly': !exists(json, 'pdfOnly') ? undefined : json['pdfOnly'],
  };
}

export function CreatePassportPrintRequestToJSON(value?: CreatePassportPrintRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'passportIds': value.passportIds,
    'template': value.template,
    'agentId': value.agentId,
    'printerName': value.printerName,
    'copies': value.copies,
    'pdfOnly': value.pdfOnly,
  };
}

