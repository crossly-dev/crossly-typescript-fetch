import { exists, mapValues } from '../../runtime.ts';
export interface ListSourcingDemandItem {
  namespace: string;
  identifierValue: string;
  /**
   * How many times anybody looked, in the window.
   */
  looks: number;
  /**
   * How many of those we had nothing for.
   */
  misses: number;
  /**
   * Distinct retailers it was seen on — breadth, not just volume.
   */
  retailers: number;
  /**
   * What the retailers were charging, median of what we saw.
   */
  medianPageCents?: number | null;
  lastSeenAt: Date;
}

export function ListSourcingDemandItemFromJSON(json: any): ListSourcingDemandItem {
  return ListSourcingDemandItemFromJSONTyped(json, false);
}

export function ListSourcingDemandItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSourcingDemandItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'namespace': json['namespace'],
    'identifierValue': json['identifierValue'],
    'looks': json['looks'],
    'misses': json['misses'],
    'retailers': json['retailers'],
    'medianPageCents': !exists(json, 'medianPageCents') ? undefined : json['medianPageCents'],
    'lastSeenAt': (new Date(json['lastSeenAt'])),
  };
}

export function ListSourcingDemandItemToJSON(value?: ListSourcingDemandItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'namespace': value.namespace,
    'identifierValue': value.identifierValue,
    'looks': value.looks,
    'misses': value.misses,
    'retailers': value.retailers,
    'medianPageCents': value.medianPageCents,
    'lastSeenAt': (value.lastSeenAt.toISOString()),
  };
}

