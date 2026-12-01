import { exists, mapValues } from '../../runtime.ts';
export interface CreateSourceSyncSyncResponse {
  started: boolean;
  platform: string;
}

export function CreateSourceSyncSyncResponseFromJSON(json: any): CreateSourceSyncSyncResponse {
  return CreateSourceSyncSyncResponseFromJSONTyped(json, false);
}

export function CreateSourceSyncSyncResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSourceSyncSyncResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'started': json['started'],
    'platform': json['platform'],
  };
}

export function CreateSourceSyncSyncResponseToJSON(value?: CreateSourceSyncSyncResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'started': value.started,
    'platform': value.platform,
  };
}

