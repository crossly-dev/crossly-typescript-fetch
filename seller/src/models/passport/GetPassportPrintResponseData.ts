import { exists, mapValues } from '../../runtime.ts';
export interface GetPassportPrintResponseData {
  jobId: string;
  status: string;
  error?: string | null;
  completedAt?: string | null;
}

export function GetPassportPrintResponseDataFromJSON(json: any): GetPassportPrintResponseData {
  return GetPassportPrintResponseDataFromJSONTyped(json, false);
}

export function GetPassportPrintResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPassportPrintResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'jobId': json['jobId'],
    'status': json['status'],
    'error': !exists(json, 'error') ? undefined : json['error'],
    'completedAt': !exists(json, 'completedAt') ? undefined : json['completedAt'],
  };
}

export function GetPassportPrintResponseDataToJSON(value?: GetPassportPrintResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'jobId': value.jobId,
    'status': value.status,
    'error': value.error,
    'completedAt': value.completedAt,
  };
}

