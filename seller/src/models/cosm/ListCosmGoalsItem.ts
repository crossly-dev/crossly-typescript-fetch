import { exists, mapValues } from '../../runtime.ts';
export interface ListCosmGoalsItem {
  goalId: string;
  name: string;
  targetBaseUnits: string;
  currentBaseUnits: string;
  /**
   * Capped at 10000 so a completed bar never reads over 100%.
   */
  progressBps: number;
  reachedAt?: string | null;
  endsAt: string;
}

export function ListCosmGoalsItemFromJSON(json: any): ListCosmGoalsItem {
  return ListCosmGoalsItemFromJSONTyped(json, false);
}

export function ListCosmGoalsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCosmGoalsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'goalId': json['goalId'],
    'name': json['name'],
    'targetBaseUnits': json['targetBaseUnits'],
    'currentBaseUnits': json['currentBaseUnits'],
    'progressBps': json['progressBps'],
    'reachedAt': !exists(json, 'reachedAt') ? undefined : json['reachedAt'],
    'endsAt': json['endsAt'],
  };
}

export function ListCosmGoalsItemToJSON(value?: ListCosmGoalsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'goalId': value.goalId,
    'name': value.name,
    'targetBaseUnits': value.targetBaseUnits,
    'currentBaseUnits': value.currentBaseUnits,
    'progressBps': value.progressBps,
    'reachedAt': value.reachedAt,
    'endsAt': value.endsAt,
  };
}

