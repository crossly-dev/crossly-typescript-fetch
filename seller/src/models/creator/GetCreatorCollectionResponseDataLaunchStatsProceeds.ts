import { exists, mapValues } from '../../runtime.ts';
export interface GetCreatorCollectionResponseDataLaunchStatsProceeds {
  /**
   * Mints that were paid for (airdrops are free).
   */
  paidMints: number;
  grossWei: string;
  /**
   * Crossly's cut, taken by the contract inside each mint.
   */
  platformWei: string;
  /**
   * What reached (or waits in the contract for) the creator.
   */
  creatorWei: string;
}

export function GetCreatorCollectionResponseDataLaunchStatsProceedsFromJSON(json: any): GetCreatorCollectionResponseDataLaunchStatsProceeds {
  return GetCreatorCollectionResponseDataLaunchStatsProceedsFromJSONTyped(json, false);
}

export function GetCreatorCollectionResponseDataLaunchStatsProceedsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCollectionResponseDataLaunchStatsProceeds {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'paidMints': json['paidMints'],
    'grossWei': json['grossWei'],
    'platformWei': json['platformWei'],
    'creatorWei': json['creatorWei'],
  };
}

export function GetCreatorCollectionResponseDataLaunchStatsProceedsToJSON(value?: GetCreatorCollectionResponseDataLaunchStatsProceeds | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'paidMints': value.paidMints,
    'grossWei': value.grossWei,
    'platformWei': value.platformWei,
    'creatorWei': value.creatorWei,
  };
}

