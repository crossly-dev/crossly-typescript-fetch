import { exists, mapValues } from '../../runtime.ts';
export interface ListConnectionHealthItemWorkflows {
  id: string;
  name: string;
  active: boolean;
  /**
   * CONNECTION_EXPIRED_PAUSE when Crossly paused it for this outage; null otherwise.
   */
  pausedReason?: string | null;
}

export function ListConnectionHealthItemWorkflowsFromJSON(json: any): ListConnectionHealthItemWorkflows {
  return ListConnectionHealthItemWorkflowsFromJSONTyped(json, false);
}

export function ListConnectionHealthItemWorkflowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListConnectionHealthItemWorkflows {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'active': json['active'],
    'pausedReason': !exists(json, 'pausedReason') ? undefined : json['pausedReason'],
  };
}

export function ListConnectionHealthItemWorkflowsToJSON(value?: ListConnectionHealthItemWorkflows | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'active': value.active,
    'pausedReason': value.pausedReason,
  };
}

