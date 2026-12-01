import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldExperienceBansItem {
  sub: string;
  reason: string;
  displayReason: string;
  expiresAt?: string | null;
  applyToAlts: boolean;
  issuedBy: ListWorldExperienceBansItemIssuedByEnum;
  createdAt: string;
}

export enum ListWorldExperienceBansItemIssuedByEnum {
  System = 'system',
  Creator = 'creator',
  Engine = 'engine',
  Ops = 'ops'
}

export function ListWorldExperienceBansItemFromJSON(json: any): ListWorldExperienceBansItem {
  return ListWorldExperienceBansItemFromJSONTyped(json, false);
}

export function ListWorldExperienceBansItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceBansItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sub': json['sub'],
    'reason': json['reason'],
    'displayReason': json['displayReason'],
    'expiresAt': !exists(json, 'expiresAt') ? undefined : json['expiresAt'],
    'applyToAlts': json['applyToAlts'],
    'issuedBy': json['issuedBy'],
    'createdAt': json['createdAt'],
  };
}

export function ListWorldExperienceBansItemToJSON(value?: ListWorldExperienceBansItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sub': value.sub,
    'reason': value.reason,
    'displayReason': value.displayReason,
    'expiresAt': value.expiresAt,
    'applyToAlts': value.applyToAlts,
    'issuedBy': value.issuedBy,
    'createdAt': value.createdAt,
  };
}

