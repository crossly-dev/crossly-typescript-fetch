import { exists, mapValues } from '../../runtime.ts';
import {
  GetCreatorCardSetProgressResponseDataPopularity,
  GetCreatorCardSetProgressResponseDataPopularityFromJSON,
  GetCreatorCardSetProgressResponseDataPopularityFromJSONTyped,
  GetCreatorCardSetProgressResponseDataPopularityToJSON,
} from './GetCreatorCardSetProgressResponseDataPopularity.ts';
import {
  GetCreatorCardSetProgressResponseDataPrintRun,
  GetCreatorCardSetProgressResponseDataPrintRunFromJSON,
  GetCreatorCardSetProgressResponseDataPrintRunFromJSONTyped,
  GetCreatorCardSetProgressResponseDataPrintRunToJSON,
} from './GetCreatorCardSetProgressResponseDataPrintRun.ts';
import {
  GetCreatorCardSetProgressResponseDataProduction,
  GetCreatorCardSetProgressResponseDataProductionFromJSON,
  GetCreatorCardSetProgressResponseDataProductionFromJSONTyped,
  GetCreatorCardSetProgressResponseDataProductionToJSON,
} from './GetCreatorCardSetProgressResponseDataProduction.ts';

export interface GetCreatorCollectionResponseDataCardSetProgress {
  gameId: string;
  live: boolean;
  steps: Array<{ [key: string]: any; }>;
  stage: GetCreatorCollectionResponseDataCardSetProgressStageEnum;
  popularity: GetCreatorCardSetProgressResponseDataPopularity;
  fundingCents: number;
  printRun: GetCreatorCardSetProgressResponseDataPrintRun;
  production?: GetCreatorCardSetProgressResponseDataProduction | null;
}

export enum GetCreatorCollectionResponseDataCardSetProgressStageEnum {
  Cosm = 'cosm',
  Nft = 'nft',
  Print = 'print',
  Printed = 'printed'
}

export function GetCreatorCollectionResponseDataCardSetProgressFromJSON(json: any): GetCreatorCollectionResponseDataCardSetProgress {
  return GetCreatorCollectionResponseDataCardSetProgressFromJSONTyped(json, false);
}

export function GetCreatorCollectionResponseDataCardSetProgressFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCollectionResponseDataCardSetProgress {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'gameId': json['gameId'],
    'live': json['live'],
    'steps': json['steps'],
    'stage': json['stage'],
    'popularity': GetCreatorCardSetProgressResponseDataPopularityFromJSON(json['popularity']),
    'fundingCents': json['fundingCents'],
    'printRun': GetCreatorCardSetProgressResponseDataPrintRunFromJSON(json['printRun']),
    'production': !exists(json, 'production') ? undefined : GetCreatorCardSetProgressResponseDataProductionFromJSON(json['production']),
  };
}

export function GetCreatorCollectionResponseDataCardSetProgressToJSON(value?: GetCreatorCollectionResponseDataCardSetProgress | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'gameId': value.gameId,
    'live': value.live,
    'steps': value.steps,
    'stage': value.stage,
    'popularity': GetCreatorCardSetProgressResponseDataPopularityToJSON(value.popularity),
    'fundingCents': value.fundingCents,
    'printRun': GetCreatorCardSetProgressResponseDataPrintRunToJSON(value.printRun),
    'production': GetCreatorCardSetProgressResponseDataProductionToJSON(value.production),
  };
}

