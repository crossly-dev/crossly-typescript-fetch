import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldContestMineResponseDataEntries,
  GetWorldContestMineResponseDataEntriesFromJSON,
  GetWorldContestMineResponseDataEntriesFromJSONTyped,
  GetWorldContestMineResponseDataEntriesToJSON,
} from './GetWorldContestMineResponseDataEntries.ts';
import {
  GetWorldContestMineResponseDataPrizes,
  GetWorldContestMineResponseDataPrizesFromJSON,
  GetWorldContestMineResponseDataPrizesFromJSONTyped,
  GetWorldContestMineResponseDataPrizesToJSON,
} from './GetWorldContestMineResponseDataPrizes.ts';

export interface GetWorldContestMineResponseData {
  entries: Array<GetWorldContestMineResponseDataEntries>;
  prizes: Array<GetWorldContestMineResponseDataPrizes>;
}

export function GetWorldContestMineResponseDataFromJSON(json: any): GetWorldContestMineResponseData {
  return GetWorldContestMineResponseDataFromJSONTyped(json, false);
}

export function GetWorldContestMineResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldContestMineResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'entries': ((json['entries'] as Array<any>).map(GetWorldContestMineResponseDataEntriesFromJSON)),
    'prizes': ((json['prizes'] as Array<any>).map(GetWorldContestMineResponseDataPrizesFromJSON)),
  };
}

export function GetWorldContestMineResponseDataToJSON(value?: GetWorldContestMineResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'entries': ((value.entries as Array<any>).map(GetWorldContestMineResponseDataEntriesToJSON)),
    'prizes': ((value.prizes as Array<any>).map(GetWorldContestMineResponseDataPrizesToJSON)),
  };
}

