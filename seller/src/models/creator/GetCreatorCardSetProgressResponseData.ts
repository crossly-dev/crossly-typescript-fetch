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
import {
  GetCreatorCardSetProgressResponseDataSteps,
  GetCreatorCardSetProgressResponseDataStepsFromJSON,
  GetCreatorCardSetProgressResponseDataStepsFromJSONTyped,
  GetCreatorCardSetProgressResponseDataStepsToJSON,
} from './GetCreatorCardSetProgressResponseDataSteps.ts';

export interface GetCreatorCardSetProgressResponseData {
  gameId: string;
  live: boolean;
  steps: Array<GetCreatorCardSetProgressResponseDataSteps>;
  stage: GetCreatorCardSetProgressResponseDataStageEnum;
  popularity: GetCreatorCardSetProgressResponseDataPopularity;
  fundingCents: number;
  printRun: GetCreatorCardSetProgressResponseDataPrintRun;
  production?: GetCreatorCardSetProgressResponseDataProduction | null;
}

export enum GetCreatorCardSetProgressResponseDataStageEnum {
  Cosm = 'cosm',
  Nft = 'nft',
  Print = 'print',
  Printed = 'printed'
}

export function GetCreatorCardSetProgressResponseDataFromJSON(json: any): GetCreatorCardSetProgressResponseData {
  return GetCreatorCardSetProgressResponseDataFromJSONTyped(json, false);
}

export function GetCreatorCardSetProgressResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCardSetProgressResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'gameId': json['gameId'],
    'live': json['live'],
    'steps': ((json['steps'] as Array<any>).map(GetCreatorCardSetProgressResponseDataStepsFromJSON)),
    'stage': json['stage'],
    'popularity': GetCreatorCardSetProgressResponseDataPopularityFromJSON(json['popularity']),
    'fundingCents': json['fundingCents'],
    'printRun': GetCreatorCardSetProgressResponseDataPrintRunFromJSON(json['printRun']),
    'production': !exists(json, 'production') ? undefined : GetCreatorCardSetProgressResponseDataProductionFromJSON(json['production']),
  };
}

export function GetCreatorCardSetProgressResponseDataToJSON(value?: GetCreatorCardSetProgressResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'gameId': value.gameId,
    'live': value.live,
    'steps': ((value.steps as Array<any>).map(GetCreatorCardSetProgressResponseDataStepsToJSON)),
    'stage': value.stage,
    'popularity': GetCreatorCardSetProgressResponseDataPopularityToJSON(value.popularity),
    'fundingCents': value.fundingCents,
    'printRun': GetCreatorCardSetProgressResponseDataPrintRunToJSON(value.printRun),
    'production': GetCreatorCardSetProgressResponseDataProductionToJSON(value.production),
  };
}

