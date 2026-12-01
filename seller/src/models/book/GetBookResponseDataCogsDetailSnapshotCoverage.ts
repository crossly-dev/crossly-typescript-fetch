import { exists, mapValues } from '../../runtime.ts';
export interface GetBookResponseDataCogsDetailSnapshotCoverage {
  beginning?: string | null;
  ending?: string | null;
}

export function GetBookResponseDataCogsDetailSnapshotCoverageFromJSON(json: any): GetBookResponseDataCogsDetailSnapshotCoverage {
  return GetBookResponseDataCogsDetailSnapshotCoverageFromJSONTyped(json, false);
}

export function GetBookResponseDataCogsDetailSnapshotCoverageFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookResponseDataCogsDetailSnapshotCoverage {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'beginning': !exists(json, 'beginning') ? undefined : json['beginning'],
    'ending': !exists(json, 'ending') ? undefined : json['ending'],
  };
}

export function GetBookResponseDataCogsDetailSnapshotCoverageToJSON(value?: GetBookResponseDataCogsDetailSnapshotCoverage | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'beginning': value.beginning,
    'ending': value.ending,
  };
}

