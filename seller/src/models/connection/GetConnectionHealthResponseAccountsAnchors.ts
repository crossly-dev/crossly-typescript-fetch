import { exists, mapValues } from '../../runtime.ts';
export interface GetConnectionHealthResponseAccountsAnchors {
  /**
   * What we were looking for. Empty ⇒ this platform is unmonitored.
   */
  expected: Array<string>;
  observations: Array<{ [key: string]: any; }>;
  /**
   * Name found carrying a non-empty value — the only honest "logged in".
   */
  present: Array<string>;
  /**
   * Name found, value is the empty string. The Whatnot class.
   */
  empty: Array<string>;
  /**
   * Name not in the jar at all.
   */
  missing: Array<string>;
  cookieCount: number;
  /**
   * Cookie names actually in the jar, truncated. This is the payload that turns
   * "anchors missing" into a diagnosis: if the jar holds 30 cookies and none
   * are ours, a rename is the likely story; if it holds three device cookies,
   * the browser is signed out. NAMES ONLY — never values.
   */
  observedCookieNames: Array<string>;
}

export function GetConnectionHealthResponseAccountsAnchorsFromJSON(json: any): GetConnectionHealthResponseAccountsAnchors {
  return GetConnectionHealthResponseAccountsAnchorsFromJSONTyped(json, false);
}

export function GetConnectionHealthResponseAccountsAnchorsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetConnectionHealthResponseAccountsAnchors {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'expected': json['expected'],
    'observations': json['observations'],
    'present': json['present'],
    'empty': json['empty'],
    'missing': json['missing'],
    'cookieCount': json['cookieCount'],
    'observedCookieNames': json['observedCookieNames'],
  };
}

export function GetConnectionHealthResponseAccountsAnchorsToJSON(value?: GetConnectionHealthResponseAccountsAnchors | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'expected': value.expected,
    'observations': value.observations,
    'present': value.present,
    'empty': value.empty,
    'missing': value.missing,
    'cookieCount': value.cookieCount,
    'observedCookieNames': value.observedCookieNames,
  };
}

