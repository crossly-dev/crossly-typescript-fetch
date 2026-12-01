import { exists, mapValues } from '../../runtime.ts';
export interface GetCreatorCollectionResponseDataSteps {
  key: string;
  label: string;
  state: GetCreatorCollectionResponseDataStepsStateEnum;
  at?: string | null;
  detail?: string | null;
  /**
   * 0..1, the current step only.
   */
  progress?: number | null;
}

export enum GetCreatorCollectionResponseDataStepsStateEnum {
  Skipped = 'skipped',
  Current = 'current',
  Failed = 'failed',
  Upcoming = 'upcoming',
  Done = 'done'
}

export function GetCreatorCollectionResponseDataStepsFromJSON(json: any): GetCreatorCollectionResponseDataSteps {
  return GetCreatorCollectionResponseDataStepsFromJSONTyped(json, false);
}

export function GetCreatorCollectionResponseDataStepsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCollectionResponseDataSteps {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'label': json['label'],
    'state': json['state'],
    'at': !exists(json, 'at') ? undefined : json['at'],
    'detail': !exists(json, 'detail') ? undefined : json['detail'],
    'progress': !exists(json, 'progress') ? undefined : json['progress'],
  };
}

export function GetCreatorCollectionResponseDataStepsToJSON(value?: GetCreatorCollectionResponseDataSteps | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'label': value.label,
    'state': value.state,
    'at': value.at,
    'detail': value.detail,
    'progress': value.progress,
  };
}

