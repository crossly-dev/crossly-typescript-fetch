import { exists, mapValues } from '../../runtime.ts';
/**
 * Guard 2/3 loosening: act on backfill events; act on a stale catch-up as written.
 */
export interface BackfillStaleCatchUp {
  backfill?: boolean | null;
  staleCatchUp?: boolean | null;
}

export function BackfillStaleCatchUpFromJSON(json: any): BackfillStaleCatchUp {
  return BackfillStaleCatchUpFromJSONTyped(json, false);
}

export function BackfillStaleCatchUpFromJSONTyped(json: any, ignoreDiscriminator: boolean): BackfillStaleCatchUp {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'backfill': !exists(json, 'backfill') ? undefined : json['backfill'],
    'staleCatchUp': !exists(json, 'staleCatchUp') ? undefined : json['staleCatchUp'],
  };
}

export function BackfillStaleCatchUpToJSON(value?: BackfillStaleCatchUp | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'backfill': value.backfill,
    'staleCatchUp': value.staleCatchUp,
  };
}

