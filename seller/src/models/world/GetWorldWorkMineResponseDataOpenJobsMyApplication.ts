import { exists, mapValues } from '../../runtime.ts';
/**
 * The viewer's application, if any.
 */
export interface GetWorldWorkMineResponseDataOpenJobsMyApplication {
  id: string;
  status: string;
}

export function GetWorldWorkMineResponseDataOpenJobsMyApplicationFromJSON(json: any): GetWorldWorkMineResponseDataOpenJobsMyApplication {
  return GetWorldWorkMineResponseDataOpenJobsMyApplicationFromJSONTyped(json, false);
}

export function GetWorldWorkMineResponseDataOpenJobsMyApplicationFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldWorkMineResponseDataOpenJobsMyApplication {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'status': json['status'],
  };
}

export function GetWorldWorkMineResponseDataOpenJobsMyApplicationToJSON(value?: GetWorldWorkMineResponseDataOpenJobsMyApplication | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'status': value.status,
  };
}

