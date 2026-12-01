import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketIndexCalendarResponseCycles {
  /**
   * e.g. "2026-12".
   */
  id: string;
  /**
   * The day the screens are run on (2nd Friday): marks, trades and units as of its close.
   */
  referenceDay: string;
  /**
   * Changes are announced on this day (5 business days before the effective day).
   */
  announceDay: string;
  /**
   * The third Friday; the new membership applies from the day after its close.
   */
  lastOldCloseDay: string;
  /**
   * First day the new membership counts.
   */
  effectiveDay: string;
  /**
   * June and December: the Blue-chip 50 is also reviewed.
   */
  semiAnnual: boolean;
}

export function GetVaultMarketIndexCalendarResponseCyclesFromJSON(json: any): GetVaultMarketIndexCalendarResponseCycles {
  return GetVaultMarketIndexCalendarResponseCyclesFromJSONTyped(json, false);
}

export function GetVaultMarketIndexCalendarResponseCyclesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketIndexCalendarResponseCycles {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'referenceDay': json['referenceDay'],
    'announceDay': json['announceDay'],
    'lastOldCloseDay': json['lastOldCloseDay'],
    'effectiveDay': json['effectiveDay'],
    'semiAnnual': json['semiAnnual'],
  };
}

export function GetVaultMarketIndexCalendarResponseCyclesToJSON(value?: GetVaultMarketIndexCalendarResponseCycles | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'referenceDay': value.referenceDay,
    'announceDay': value.announceDay,
    'lastOldCloseDay': value.lastOldCloseDay,
    'effectiveDay': value.effectiveDay,
    'semiAnnual': value.semiAnnual,
  };
}

