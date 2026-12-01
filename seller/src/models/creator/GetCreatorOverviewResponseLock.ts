import { exists, mapValues } from '../../runtime.ts';
export interface GetCreatorOverviewResponseLock {
  level: GetCreatorOverviewResponseLockLevelEnum;
  activeStrikes: number;
  /**
   * When authoring unlocks again (null: not locked, or locked until strikes expire).
   */
  lockedUntil?: string | null;
  locked: boolean;
}

export enum GetCreatorOverviewResponseLockLevelEnum {
  Warning = 'warning',
  None = 'none',
  Lock7d = 'lock_7d',
  Lock30d = 'lock_30d',
  Removed = 'removed'
}

export function GetCreatorOverviewResponseLockFromJSON(json: any): GetCreatorOverviewResponseLock {
  return GetCreatorOverviewResponseLockFromJSONTyped(json, false);
}

export function GetCreatorOverviewResponseLockFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorOverviewResponseLock {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'level': json['level'],
    'activeStrikes': json['activeStrikes'],
    'lockedUntil': !exists(json, 'lockedUntil') ? undefined : json['lockedUntil'],
    'locked': json['locked'],
  };
}

export function GetCreatorOverviewResponseLockToJSON(value?: GetCreatorOverviewResponseLock | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'level': value.level,
    'activeStrikes': value.activeStrikes,
    'lockedUntil': value.lockedUntil,
    'locked': value.locked,
  };
}

