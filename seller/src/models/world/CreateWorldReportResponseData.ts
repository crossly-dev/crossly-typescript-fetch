import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldReportResponseData {
  id: string;
  experienceId: string;
  status: string;
  conformance: boolean;
  message: string;
  createdAt: string;
}

export function CreateWorldReportResponseDataFromJSON(json: any): CreateWorldReportResponseData {
  return CreateWorldReportResponseDataFromJSONTyped(json, false);
}

export function CreateWorldReportResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldReportResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'experienceId': json['experienceId'],
    'status': json['status'],
    'conformance': json['conformance'],
    'message': json['message'],
    'createdAt': json['createdAt'],
  };
}

export function CreateWorldReportResponseDataToJSON(value?: CreateWorldReportResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'experienceId': value.experienceId,
    'status': value.status,
    'conformance': value.conformance,
    'message': value.message,
    'createdAt': value.createdAt,
  };
}

