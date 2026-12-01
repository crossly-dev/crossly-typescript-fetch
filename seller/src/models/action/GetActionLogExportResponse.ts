import { exists, mapValues } from '../../runtime.ts';
export interface GetActionLogExportResponse {
  id: string;
  state: string;
  format: string;
  report: string;
  empty: boolean;
  rows?: number | null;
  error?: string | null;
  createdAt: string;
  expiresAt?: string | null;
}

export function GetActionLogExportResponseFromJSON(json: any): GetActionLogExportResponse {
  return GetActionLogExportResponseFromJSONTyped(json, false);
}

export function GetActionLogExportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetActionLogExportResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'state': json['state'],
    'format': json['format'],
    'report': json['report'],
    'empty': json['empty'],
    'rows': !exists(json, 'rows') ? undefined : json['rows'],
    'error': !exists(json, 'error') ? undefined : json['error'],
    'createdAt': json['createdAt'],
    'expiresAt': !exists(json, 'expiresAt') ? undefined : json['expiresAt'],
  };
}

export function GetActionLogExportResponseToJSON(value?: GetActionLogExportResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'state': value.state,
    'format': value.format,
    'report': value.report,
    'empty': value.empty,
    'rows': value.rows,
    'error': value.error,
    'createdAt': value.createdAt,
    'expiresAt': value.expiresAt,
  };
}

