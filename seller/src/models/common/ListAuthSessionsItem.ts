import { exists, mapValues } from '../../runtime.ts';
export interface ListAuthSessionsItem {
  userAgent?: string | null;
  ipCountry?: string | null;
  /**
   * = lastActiveAt (the v1 name since before Atlas).
   */
  lastUsedAt?: string | null;
  /**
   * 'atlas', or 'legacy' for an old Crossly session the bridge could still revive (v1 only, until 2027-01-15).
   */
  source: ListAuthSessionsItemSourceEnum;
  status: ListAuthSessionsItemStatusEnum;
  deviceType: ListAuthSessionsItemDeviceTypeEnum;
  id: string;
  /**
   * "Chrome on macOS".
   */
  device: string;
  ipAddress?: string | null;
  /**
   * "New Brunswick, US".
   */
  location?: string | null;
  createdAt?: string | null;
  lastActiveAt?: string | null;
  expiresAt?: string | null;
  /**
   * The session making the call (cookie or bearer: Atlas marks exactly one).
   */
  isCurrent: boolean;
  /**
   * How it signed in: "Google", "Password", "Passkey"…; null for a session from before Atlas recorded it.
   */
  signedInWith?: string | null;
  /**
   * A second step was proven at sign-in (or by a later step-up).
   */
  twoStep: boolean;
}

export enum ListAuthSessionsItemSourceEnum {
  Atlas = 'atlas',
  Legacy = 'legacy'
}/**
*/
export enum ListAuthSessionsItemStatusEnum {
  Active = 'active',
  Expired = 'expired'
}/**
*/
export enum ListAuthSessionsItemDeviceTypeEnum {
  Desktop = 'desktop',
  Mobile = 'mobile',
  Tablet = 'tablet',
  App = 'app',
  Unknown = 'unknown'
}

export function ListAuthSessionsItemFromJSON(json: any): ListAuthSessionsItem {
  return ListAuthSessionsItemFromJSONTyped(json, false);
}

export function ListAuthSessionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListAuthSessionsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'userAgent': !exists(json, 'userAgent') ? undefined : json['userAgent'],
    'ipCountry': !exists(json, 'ipCountry') ? undefined : json['ipCountry'],
    'lastUsedAt': !exists(json, 'lastUsedAt') ? undefined : json['lastUsedAt'],
    'source': json['source'],
    'status': json['status'],
    'deviceType': json['deviceType'],
    'id': json['id'],
    'device': json['device'],
    'ipAddress': !exists(json, 'ipAddress') ? undefined : json['ipAddress'],
    'location': !exists(json, 'location') ? undefined : json['location'],
    'createdAt': !exists(json, 'createdAt') ? undefined : json['createdAt'],
    'lastActiveAt': !exists(json, 'lastActiveAt') ? undefined : json['lastActiveAt'],
    'expiresAt': !exists(json, 'expiresAt') ? undefined : json['expiresAt'],
    'isCurrent': json['isCurrent'],
    'signedInWith': !exists(json, 'signedInWith') ? undefined : json['signedInWith'],
    'twoStep': json['twoStep'],
  };
}

export function ListAuthSessionsItemToJSON(value?: ListAuthSessionsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'userAgent': value.userAgent,
    'ipCountry': value.ipCountry,
    'lastUsedAt': value.lastUsedAt,
    'source': value.source,
    'status': value.status,
    'deviceType': value.deviceType,
    'id': value.id,
    'device': value.device,
    'ipAddress': value.ipAddress,
    'location': value.location,
    'createdAt': value.createdAt,
    'lastActiveAt': value.lastActiveAt,
    'expiresAt': value.expiresAt,
    'isCurrent': value.isCurrent,
    'signedInWith': value.signedInWith,
    'twoStep': value.twoStep,
  };
}

