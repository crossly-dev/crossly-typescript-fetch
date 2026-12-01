import { exists, mapValues } from '../../runtime.ts';
import {
  CreateTcgNftReconcileResponseData,
  CreateTcgNftReconcileResponseDataFromJSON,
  CreateTcgNftReconcileResponseDataFromJSONTyped,
  CreateTcgNftReconcileResponseDataToJSON,
} from './CreateTcgNftReconcileResponseData.ts';

export interface CreateTcgNftReconcileResponse {
  data: CreateTcgNftReconcileResponseData;
}

export function CreateTcgNftReconcileResponseFromJSON(json: any): CreateTcgNftReconcileResponse {
  return CreateTcgNftReconcileResponseFromJSONTyped(json, false);
}

export function CreateTcgNftReconcileResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTcgNftReconcileResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateTcgNftReconcileResponseDataFromJSON(json['data']),
  };
}

export function CreateTcgNftReconcileResponseToJSON(value?: CreateTcgNftReconcileResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateTcgNftReconcileResponseDataToJSON(value.data),
  };
}

