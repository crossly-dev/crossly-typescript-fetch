import { exists, mapValues } from '../../runtime.ts';
export interface ListCreatorCreationsItemMint {
  eligible: boolean;
  stage?: ListCreatorCreationsItemMintStageEnum;
}

export enum ListCreatorCreationsItemMintStageEnum {
  Live = 'live',
  Eligible = 'eligible',
  Designed = 'designed',
  Drafted = 'drafted',
  Deploying = 'deploying',
  Ended = 'ended'
}

export function ListCreatorCreationsItemMintFromJSON(json: any): ListCreatorCreationsItemMint {
  return ListCreatorCreationsItemMintFromJSONTyped(json, false);
}

export function ListCreatorCreationsItemMintFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCreatorCreationsItemMint {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'eligible': json['eligible'],
    'stage': !exists(json, 'stage') ? undefined : json['stage'],
  };
}

export function ListCreatorCreationsItemMintToJSON(value?: ListCreatorCreationsItemMint | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'eligible': value.eligible,
    'stage': value.stage,
  };
}

