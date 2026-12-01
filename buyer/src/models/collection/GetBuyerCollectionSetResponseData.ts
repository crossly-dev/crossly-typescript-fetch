import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerCollectionSetResponseDataGroup,
  GetBuyerCollectionSetResponseDataGroupFromJSON,
  GetBuyerCollectionSetResponseDataGroupFromJSONTyped,
  GetBuyerCollectionSetResponseDataGroupToJSON,
} from './GetBuyerCollectionSetResponseDataGroup.ts';
import {
  GetBuyerCollectionSetResponseDataLeaderboard,
  GetBuyerCollectionSetResponseDataLeaderboardFromJSON,
  GetBuyerCollectionSetResponseDataLeaderboardFromJSONTyped,
  GetBuyerCollectionSetResponseDataLeaderboardToJSON,
} from './GetBuyerCollectionSetResponseDataLeaderboard.ts';
import {
  GetBuyerCollectionSetResponseDataPieces,
  GetBuyerCollectionSetResponseDataPiecesFromJSON,
  GetBuyerCollectionSetResponseDataPiecesFromJSONTyped,
  GetBuyerCollectionSetResponseDataPiecesToJSON,
} from './GetBuyerCollectionSetResponseDataPieces.ts';

export interface GetBuyerCollectionSetResponseData {
  group: GetBuyerCollectionSetResponseDataGroup;
  pct: number;
  pieces: Array<GetBuyerCollectionSetResponseDataPieces>;
  missing: number;
  missingCostCents: number;
  missingUnpriced: number;
  leaderboard: Array<GetBuyerCollectionSetResponseDataLeaderboard>;
  myRank?: number | null;
  leaderboardOptIn: boolean;
}

export function GetBuyerCollectionSetResponseDataFromJSON(json: any): GetBuyerCollectionSetResponseData {
  return GetBuyerCollectionSetResponseDataFromJSONTyped(json, false);
}

export function GetBuyerCollectionSetResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCollectionSetResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'group': GetBuyerCollectionSetResponseDataGroupFromJSON(json['group']),
    'pct': json['pct'],
    'pieces': ((json['pieces'] as Array<any>).map(GetBuyerCollectionSetResponseDataPiecesFromJSON)),
    'missing': json['missing'],
    'missingCostCents': json['missingCostCents'],
    'missingUnpriced': json['missingUnpriced'],
    'leaderboard': ((json['leaderboard'] as Array<any>).map(GetBuyerCollectionSetResponseDataLeaderboardFromJSON)),
    'myRank': !exists(json, 'myRank') ? undefined : json['myRank'],
    'leaderboardOptIn': json['leaderboardOptIn'],
  };
}

export function GetBuyerCollectionSetResponseDataToJSON(value?: GetBuyerCollectionSetResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'group': GetBuyerCollectionSetResponseDataGroupToJSON(value.group),
    'pct': value.pct,
    'pieces': ((value.pieces as Array<any>).map(GetBuyerCollectionSetResponseDataPiecesToJSON)),
    'missing': value.missing,
    'missingCostCents': value.missingCostCents,
    'missingUnpriced': value.missingUnpriced,
    'leaderboard': ((value.leaderboard as Array<any>).map(GetBuyerCollectionSetResponseDataLeaderboardToJSON)),
    'myRank': value.myRank,
    'leaderboardOptIn': value.leaderboardOptIn,
  };
}

