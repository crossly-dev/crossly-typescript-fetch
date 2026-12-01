import { exists, mapValues } from '../../runtime.ts';
export interface CreatePlatformAccountRefreshStatusResponseResults {
  id: string;
  platform: string;
  status: string;
  /**
   * A probe ran and the platform answered (false: no healthcheck action, archived, or the call never got through).
   */
  checked: boolean;
}

export function CreatePlatformAccountRefreshStatusResponseResultsFromJSON(json: any): CreatePlatformAccountRefreshStatusResponseResults {
  return CreatePlatformAccountRefreshStatusResponseResultsFromJSONTyped(json, false);
}

export function CreatePlatformAccountRefreshStatusResponseResultsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePlatformAccountRefreshStatusResponseResults {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'platform': json['platform'],
    'status': json['status'],
    'checked': json['checked'],
  };
}

export function CreatePlatformAccountRefreshStatusResponseResultsToJSON(value?: CreatePlatformAccountRefreshStatusResponseResults | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'platform': value.platform,
    'status': value.status,
    'checked': value.checked,
  };
}

