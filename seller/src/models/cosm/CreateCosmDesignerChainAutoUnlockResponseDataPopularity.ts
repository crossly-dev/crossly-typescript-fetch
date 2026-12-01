import { exists, mapValues } from '../../runtime.ts';
export interface CreateCosmDesignerChainAutoUnlockResponseDataPopularity {
  /**
   * Distinct people holding a live copy.
   */
  holders: number;
  /**
   * Copies issued so far (editions claimed).
   */
  issued: number;
  /**
   * The design's edition cap. Null = open edition, never eligible (minting it means nothing).
   */
  maxSupply?: number | null;
  /**
   * Copies resold between players (closed auction sales).
   */
  resales: number;
  /**
   * People wearing / placing it right now.
   */
  inUse: number;
  progress: number;
  passed: boolean;
  why?: string | null;
}

export function CreateCosmDesignerChainAutoUnlockResponseDataPopularityFromJSON(json: any): CreateCosmDesignerChainAutoUnlockResponseDataPopularity {
  return CreateCosmDesignerChainAutoUnlockResponseDataPopularityFromJSONTyped(json, false);
}

export function CreateCosmDesignerChainAutoUnlockResponseDataPopularityFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmDesignerChainAutoUnlockResponseDataPopularity {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'holders': json['holders'],
    'issued': json['issued'],
    'maxSupply': !exists(json, 'maxSupply') ? undefined : json['maxSupply'],
    'resales': json['resales'],
    'inUse': json['inUse'],
    'progress': json['progress'],
    'passed': json['passed'],
    'why': !exists(json, 'why') ? undefined : json['why'],
  };
}

export function CreateCosmDesignerChainAutoUnlockResponseDataPopularityToJSON(value?: CreateCosmDesignerChainAutoUnlockResponseDataPopularity | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'holders': value.holders,
    'issued': value.issued,
    'maxSupply': value.maxSupply,
    'resales': value.resales,
    'inUse': value.inUse,
    'progress': value.progress,
    'passed': value.passed,
    'why': value.why,
  };
}

