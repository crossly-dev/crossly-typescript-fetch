import { exists, mapValues } from '../../runtime.ts';
export interface CreateTcgNftReconcileResponseData {
  gone: number;
  arrived: number;
  complete: boolean;
}

export function CreateTcgNftReconcileResponseDataFromJSON(json: any): CreateTcgNftReconcileResponseData {
  return CreateTcgNftReconcileResponseDataFromJSONTyped(json, false);
}

export function CreateTcgNftReconcileResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTcgNftReconcileResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'gone': json['gone'],
    'arrived': json['arrived'],
    'complete': json['complete'],
  };
}

export function CreateTcgNftReconcileResponseDataToJSON(value?: CreateTcgNftReconcileResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'gone': value.gone,
    'arrived': value.arrived,
    'complete': value.complete,
  };
}

