import { exists, mapValues } from '../../runtime.ts';
export interface GetTcgCreatorGamePopularityResponseData {
  /**
   * Distinct people holding at least one live copy of a card in the set.
   */
  holders: number;
  /**
   * Packs bought with COSM and opened.
   */
  packsOpened: number;
  /**
   * Single cards resold between players.
   */
  resales: number;
  progress: number;
  passed: boolean;
  why?: string | null;
}

export function GetTcgCreatorGamePopularityResponseDataFromJSON(json: any): GetTcgCreatorGamePopularityResponseData {
  return GetTcgCreatorGamePopularityResponseDataFromJSONTyped(json, false);
}

export function GetTcgCreatorGamePopularityResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTcgCreatorGamePopularityResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'holders': json['holders'],
    'packsOpened': json['packsOpened'],
    'resales': json['resales'],
    'progress': json['progress'],
    'passed': json['passed'],
    'why': !exists(json, 'why') ? undefined : json['why'],
  };
}

export function GetTcgCreatorGamePopularityResponseDataToJSON(value?: GetTcgCreatorGamePopularityResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'holders': value.holders,
    'packsOpened': value.packsOpened,
    'resales': value.resales,
    'progress': value.progress,
    'passed': value.passed,
    'why': value.why,
  };
}

