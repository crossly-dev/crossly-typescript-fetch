import { exists, mapValues } from '../../runtime.ts';
/**
 * The seller behind a Worlds experience, linking back to their shop (buyer-led discovery).
 */
export interface UsernameHref {
  username: string;
  href: string;
}

export function UsernameHrefFromJSON(json: any): UsernameHref {
  return UsernameHrefFromJSONTyped(json, false);
}

export function UsernameHrefFromJSONTyped(json: any, ignoreDiscriminator: boolean): UsernameHref {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'username': json['username'],
    'href': json['href'],
  };
}

export function UsernameHrefToJSON(value?: UsernameHref | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'username': value.username,
    'href': value.href,
  };
}

