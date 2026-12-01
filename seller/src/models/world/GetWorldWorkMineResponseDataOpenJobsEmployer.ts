import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldWorkMineResponseDataOpenJobsEmployer {
  name: string;
  score: { [key: string]: any; };
}

export function GetWorldWorkMineResponseDataOpenJobsEmployerFromJSON(json: any): GetWorldWorkMineResponseDataOpenJobsEmployer {
  return GetWorldWorkMineResponseDataOpenJobsEmployerFromJSONTyped(json, false);
}

export function GetWorldWorkMineResponseDataOpenJobsEmployerFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldWorkMineResponseDataOpenJobsEmployer {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'score': json['score'],
  };
}

export function GetWorldWorkMineResponseDataOpenJobsEmployerToJSON(value?: GetWorldWorkMineResponseDataOpenJobsEmployer | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'score': value.score,
  };
}

