import { exists, mapValues } from '../../runtime.ts';
export interface UpdateChannelAccountHistoryImportRequest {
  /**
   * null = All time (no limit); 0 = None; a positive integer = days.
   */
  days: number | null;
}

export function UpdateChannelAccountHistoryImportRequestFromJSON(json: any): UpdateChannelAccountHistoryImportRequest {
  return UpdateChannelAccountHistoryImportRequestFromJSONTyped(json, false);
}

export function UpdateChannelAccountHistoryImportRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateChannelAccountHistoryImportRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'days': json['days'],
  };
}

export function UpdateChannelAccountHistoryImportRequestToJSON(value?: UpdateChannelAccountHistoryImportRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'days': value.days,
  };
}

