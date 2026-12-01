import { exists, mapValues } from '../../runtime.ts';
import {
  GetCreatorCollectionResponseDataSteps,
  GetCreatorCollectionResponseDataStepsFromJSON,
  GetCreatorCollectionResponseDataStepsFromJSONTyped,
  GetCreatorCollectionResponseDataStepsToJSON,
} from './GetCreatorCollectionResponseDataSteps.ts';

export interface GetCreatorCreationResponseDataMint {
  eligible: boolean;
  stage: GetCreatorCreationResponseDataMintStageEnum;
  steps: Array<GetCreatorCollectionResponseDataSteps>;
  collectionId?: string | null;
}

export enum GetCreatorCreationResponseDataMintStageEnum {
  Live = 'live',
  Eligible = 'eligible',
  Designed = 'designed',
  Drafted = 'drafted',
  Deploying = 'deploying',
  Ended = 'ended'
}

export function GetCreatorCreationResponseDataMintFromJSON(json: any): GetCreatorCreationResponseDataMint {
  return GetCreatorCreationResponseDataMintFromJSONTyped(json, false);
}

export function GetCreatorCreationResponseDataMintFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCreationResponseDataMint {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'eligible': json['eligible'],
    'stage': json['stage'],
    'steps': ((json['steps'] as Array<any>).map(GetCreatorCollectionResponseDataStepsFromJSON)),
    'collectionId': !exists(json, 'collectionId') ? undefined : json['collectionId'],
  };
}

export function GetCreatorCreationResponseDataMintToJSON(value?: GetCreatorCreationResponseDataMint | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'eligible': value.eligible,
    'stage': value.stage,
    'steps': ((value.steps as Array<any>).map(GetCreatorCollectionResponseDataStepsToJSON)),
    'collectionId': value.collectionId,
  };
}

