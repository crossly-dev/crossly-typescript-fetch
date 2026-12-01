import { exists, mapValues } from '../../runtime.ts';
export interface GetCreatorCardSetProgressResponseDataSteps {
  key: GetCreatorCardSetProgressResponseDataStepsKeyEnum;
  label: string;
  /**
   * 0..1
   */
  progress: number;
  done: boolean;
  detail: string;
}

export enum GetCreatorCardSetProgressResponseDataStepsKeyEnum {
  Cosm = 'cosm',
  Nft = 'nft',
  Print = 'print'
}

export function GetCreatorCardSetProgressResponseDataStepsFromJSON(json: any): GetCreatorCardSetProgressResponseDataSteps {
  return GetCreatorCardSetProgressResponseDataStepsFromJSONTyped(json, false);
}

export function GetCreatorCardSetProgressResponseDataStepsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCardSetProgressResponseDataSteps {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'label': json['label'],
    'progress': json['progress'],
    'done': json['done'],
    'detail': json['detail'],
  };
}

export function GetCreatorCardSetProgressResponseDataStepsToJSON(value?: GetCreatorCardSetProgressResponseDataSteps | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'label': value.label,
    'progress': value.progress,
    'done': value.done,
    'detail': value.detail,
  };
}

