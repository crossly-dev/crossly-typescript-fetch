import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldGameReportRequest {
  reason: string;
  detail?: string;
}

export function CreateWorldGameReportRequestFromJSON(json: any): CreateWorldGameReportRequest {
  return CreateWorldGameReportRequestFromJSONTyped(json, false);
}

export function CreateWorldGameReportRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGameReportRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'reason': json['reason'],
    'detail': !exists(json, 'detail') ? undefined : json['detail'],
  };
}

export function CreateWorldGameReportRequestToJSON(value?: CreateWorldGameReportRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'reason': value.reason,
    'detail': value.detail,
  };
}

