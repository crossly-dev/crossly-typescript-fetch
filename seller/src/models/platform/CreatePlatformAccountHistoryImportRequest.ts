import { exists, mapValues } from '../../runtime.ts';
export interface CreatePlatformAccountHistoryImportRequest {
  /**
   * null = All time (no limit); 0 = None; a positive integer = days.
   */
  days: number | null;
  /**
   * The platform account to save it on (GET /api/v1/connections). Omitted = every pending account.
   */
  accountId?: string;
}

export function CreatePlatformAccountHistoryImportRequestFromJSON(json: any): CreatePlatformAccountHistoryImportRequest {
  return CreatePlatformAccountHistoryImportRequestFromJSONTyped(json, false);
}

export function CreatePlatformAccountHistoryImportRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePlatformAccountHistoryImportRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'days': json['days'],
    'accountId': !exists(json, 'accountId') ? undefined : json['accountId'],
  };
}

export function CreatePlatformAccountHistoryImportRequestToJSON(value?: CreatePlatformAccountHistoryImportRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'days': value.days,
    'accountId': value.accountId,
  };
}

