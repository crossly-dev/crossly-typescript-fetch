import { exists, mapValues } from '../../runtime.ts';
export interface CreateImportCompetitorResponseCapacity {
  /**
   * Items the plan allows per calendar month. `null` = unlimited.
   */
  limit?: number | null;
  /**
   * Items already created this month, before this import.
   */
  used: number;
  /**
   * New items this import may still add. `null` = unlimited.
   */
  remaining?: number | null;
  tier: string;
}

export function CreateImportCompetitorResponseCapacityFromJSON(json: any): CreateImportCompetitorResponseCapacity {
  return CreateImportCompetitorResponseCapacityFromJSONTyped(json, false);
}

export function CreateImportCompetitorResponseCapacityFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateImportCompetitorResponseCapacity {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'limit': !exists(json, 'limit') ? undefined : json['limit'],
    'used': json['used'],
    'remaining': !exists(json, 'remaining') ? undefined : json['remaining'],
    'tier': json['tier'],
  };
}

export function CreateImportCompetitorResponseCapacityToJSON(value?: CreateImportCompetitorResponseCapacity | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'limit': value.limit,
    'used': value.used,
    'remaining': value.remaining,
    'tier': value.tier,
  };
}

