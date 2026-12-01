import { exists, mapValues } from '../../runtime.ts';
export interface GetCreatorCollectionResponseDataProblems {
  part: GetCreatorCollectionResponseDataProblemsPartEnum;
  message: string;
}

export enum GetCreatorCollectionResponseDataProblemsPartEnum {
  Dashboard = 'dashboard',
  LaunchStats = 'launchStats',
  Progress = 'progress',
  Perks = 'perks'
}

export function GetCreatorCollectionResponseDataProblemsFromJSON(json: any): GetCreatorCollectionResponseDataProblems {
  return GetCreatorCollectionResponseDataProblemsFromJSONTyped(json, false);
}

export function GetCreatorCollectionResponseDataProblemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCollectionResponseDataProblems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'part': json['part'],
    'message': json['message'],
  };
}

export function GetCreatorCollectionResponseDataProblemsToJSON(value?: GetCreatorCollectionResponseDataProblems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'part': value.part,
    'message': value.message,
  };
}

