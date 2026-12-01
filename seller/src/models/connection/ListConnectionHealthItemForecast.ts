import { exists, mapValues } from '../../runtime.ts';
export interface ListConnectionHealthItemForecast {
  /**
   * ISO; null = nothing known ends this connection on a date.
   */
  expiresAt?: string | null;
  source?: ListConnectionHealthItemForecastSourceEnum;
  /**
   * Whole days left, rounded up (0 = today or already past); null with no expiry.
   */
  daysLeft?: number | null;
  /**
   * Alive and inside EXPIRING_SOON_DAYS. A dead connection is never "expiring": it already ended.
   */
  expiringSoon: boolean;
  /**
   * The platform's typical lifetime, when it has one (CONNECTION_LIFETIMES).
   */
  lifetimeDays?: number | null;
}

export enum ListConnectionHealthItemForecastSourceEnum {
  Token = 'token',
  Typical = 'typical'
}

export function ListConnectionHealthItemForecastFromJSON(json: any): ListConnectionHealthItemForecast {
  return ListConnectionHealthItemForecastFromJSONTyped(json, false);
}

export function ListConnectionHealthItemForecastFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListConnectionHealthItemForecast {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'expiresAt': !exists(json, 'expiresAt') ? undefined : json['expiresAt'],
    'source': !exists(json, 'source') ? undefined : json['source'],
    'daysLeft': !exists(json, 'daysLeft') ? undefined : json['daysLeft'],
    'expiringSoon': json['expiringSoon'],
    'lifetimeDays': !exists(json, 'lifetimeDays') ? undefined : json['lifetimeDays'],
  };
}

export function ListConnectionHealthItemForecastToJSON(value?: ListConnectionHealthItemForecast | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'expiresAt': value.expiresAt,
    'source': value.source,
    'daysLeft': value.daysLeft,
    'expiringSoon': value.expiringSoon,
    'lifetimeDays': value.lifetimeDays,
  };
}

