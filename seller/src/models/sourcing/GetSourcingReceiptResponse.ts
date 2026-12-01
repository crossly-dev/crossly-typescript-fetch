import { exists, mapValues } from '../../runtime.ts';
export interface GetSourcingReceiptResponse {
  log: Array<any>;
}

export function GetSourcingReceiptResponseFromJSON(json: any): GetSourcingReceiptResponse {
  return GetSourcingReceiptResponseFromJSONTyped(json, false);
}

export function GetSourcingReceiptResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSourcingReceiptResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'log': json['log'],
  };
}

export function GetSourcingReceiptResponseToJSON(value?: GetSourcingReceiptResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'log': value.log,
  };
}

