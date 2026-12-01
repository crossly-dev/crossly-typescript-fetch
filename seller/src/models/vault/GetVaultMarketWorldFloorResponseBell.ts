import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketWorldFloorResponseBell {
  /**
   * A key went live in the last VM_FLOOR.bellRingS.
   */
  ringing: boolean;
  /**
   * The key that rang it (or the next to open).
   */
  title?: string | null;
  /**
   * The board line for it (ASCII).
   */
  line?: string | null;
  /**
   * When the ringing key opened (ISO). Clients ring once per value.
   */
  liveAt?: string | null;
  marketHref?: string | null;
  /**
   * The next key to open, as a board line, when one is scheduled.
   */
  next?: string | null;
}

export function GetVaultMarketWorldFloorResponseBellFromJSON(json: any): GetVaultMarketWorldFloorResponseBell {
  return GetVaultMarketWorldFloorResponseBellFromJSONTyped(json, false);
}

export function GetVaultMarketWorldFloorResponseBellFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketWorldFloorResponseBell {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ringing': json['ringing'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'line': !exists(json, 'line') ? undefined : json['line'],
    'liveAt': !exists(json, 'liveAt') ? undefined : json['liveAt'],
    'marketHref': !exists(json, 'marketHref') ? undefined : json['marketHref'],
    'next': !exists(json, 'next') ? undefined : json['next'],
  };
}

export function GetVaultMarketWorldFloorResponseBellToJSON(value?: GetVaultMarketWorldFloorResponseBell | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ringing': value.ringing,
    'title': value.title,
    'line': value.line,
    'liveAt': value.liveAt,
    'marketHref': value.marketHref,
    'next': value.next,
  };
}

